from sentence_transformers import SentenceTransformer
from pymongo import MongoClient
from qdrant_client import QdrantClient
from qdrant_client.models import (
    PointStruct,
    Filter,
    FieldCondition,
    MatchValue,
)
from fastapi import FastAPI
from pydantic import BaseModel
from dotenv import load_dotenv
import uuid
import os

# --------------------------------------------------
# CONFIG
# --------------------------------------------------

load_dotenv()

MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017")
DB_NAME = "ncert_doubt_solver"
COLLECTION = "chunks"

QDRANT_HOST = os.getenv("QDRANT_HOST", "localhost")
QDRANT_PORT = int(os.getenv("QDRANT_PORT", 6333))
QDRANT_COLLECTION = "ncert_chunks"

MODEL_NAME = "sentence-transformers/all-MiniLM-L6-v2"

# --------------------------------------------------
# INIT
# --------------------------------------------------

model = SentenceTransformer(MODEL_NAME)

mongo = MongoClient(MONGO_URI)
chunks_col = mongo[DB_NAME][COLLECTION]

qdrant = QdrantClient(host=QDRANT_HOST, port=QDRANT_PORT)

app = FastAPI(title="NCERT Embedding & Retrieval Service")

# --------------------------------------------------
# UTILITIES
# --------------------------------------------------

def ensure_collection():
    if not qdrant.collection_exists(QDRANT_COLLECTION):
        qdrant.create_collection(
            collection_name=QDRANT_COLLECTION,
            vectors_config={
                "size": 384,
                "distance": "Cosine",
            },
        )

# --------------------------------------------------
# LEGACY INGESTION (OPTIONAL / DEBUG)
# --------------------------------------------------

def ingest_to_qdrant():
    """
    Legacy bulk ingestion:
    Reads ALL chunks from MongoDB and indexes into Qdrant.
    Not used by UI upload flow, but kept for safety/debug.
    """
    ensure_collection()

    docs = list(chunks_col.find({}))
    if not docs:
        print("⚠️ No chunks found in MongoDB")
        return

    texts = [doc["text"] for doc in docs]
    embeddings = model.encode(texts, show_progress_bar=True)

    points = []
    for doc, vector in zip(docs, embeddings):
        points.append(
            PointStruct(
                id=str(uuid.uuid4()),
                vector=vector.tolist(),
                payload={
                    "mongo_id": str(doc["_id"]),
                    "grade": doc["grade"],
                    "subject": doc["subject"].lower(),
                    "chapter": doc.get("chapter", "UNKNOWN"),
                    "source": doc.get("source", ""),
                    "text": doc["text"],
                },
            )
        )

    qdrant.upsert(
        collection_name=QDRANT_COLLECTION,
        points=points,
    )

    print(f"✅ Ingested {len(points)} chunks into Qdrant")

# --------------------------------------------------
# REQUEST SCHEMAS
# --------------------------------------------------

class ChunkIn(BaseModel):
    id: str
    text: str
    grade: int
    subject: str
    chapter: str | None = "UNKNOWN"
    source: str | None = ""

class EmbedRequest(BaseModel):
    chunks: list[ChunkIn]

class SearchQuery(BaseModel):
    query: str
    grade: int | None = None
    subject: str | None = None
    top_k: int = 5

# --------------------------------------------------
# NEW: EMBED ENDPOINT (USED BY UI UPLOAD FLOW)
# --------------------------------------------------

@app.post("/embed")
def embed_chunks(req: EmbedRequest):
    """
    Receives chunks from Node backend after PDF upload,
    embeds them, and stores vectors in Qdrant.
    """
    ensure_collection()

    if not req.chunks:
        return {"status": "no_chunks"}

    texts = [c.text for c in req.chunks]
    embeddings = model.encode(texts, show_progress_bar=False)

    points = []
    for chunk, vector in zip(req.chunks, embeddings):
        points.append(
            PointStruct(
                id=str(uuid.uuid4()),
                vector=vector.tolist(),
                payload={
                    "mongo_id": chunk.id,
                    "grade": chunk.grade,
                    "subject": chunk.subject,
                    "chapter": chunk.chapter,
                    "source": chunk.source,
                    "text": chunk.text,
                },
            )
        )

    qdrant.upsert(
        collection_name=QDRANT_COLLECTION,
        points=points,
    )

    return {
        "status": "success",
        "chunks_indexed": len(points),
    }

# --------------------------------------------------
# SEARCH API (USED BY RETRIEVAL)
# --------------------------------------------------

@app.post("/search")
def search(query: SearchQuery):
    query_vector = model.encode(query.query).tolist()

    qdrant_filter = None
    conditions = []

    if query.grade is not None:
        conditions.append(
            FieldCondition(
                key="grade",
                match=MatchValue(value=query.grade),
            )
        )

    if query.subject is not None:
        conditions.append(
            FieldCondition(
                key="subject",
                match=MatchValue(value=query.subject),
            )
        )

    if conditions:
        qdrant_filter = Filter(must=conditions)

    search_result = qdrant.query_points(
        collection_name=QDRANT_COLLECTION,
        query=query_vector,
        limit=query.top_k,
        with_payload=True,
        query_filter=qdrant_filter,
    )

    results = []
    for point in search_result.points:
        results.append(
            {
                "mongo_id": point.payload.get("mongo_id"),
                "score": point.score,
                "payload": point.payload,
            }
        )

    return {"results": results}

# --------------------------------------------------
# LOCAL RUN (OPTIONAL)
# --------------------------------------------------

if __name__ == "__main__":
    ensure_collection()
    ingest_to_qdrant()
