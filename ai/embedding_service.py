from sentence_transformers import SentenceTransformer
from pymongo import MongoClient
from qdrant_client import QdrantClient
from qdrant_client.models import PointStruct
from qdrant_client.models import Filter, FieldCondition, MatchValue
from fastapi import FastAPI
from pydantic import BaseModel
import uuid

# CONFIG
MONGO_URI = "mongodb://localhost:27017"
DB_NAME = "ncert_doubt_solver"
COLLECTION = "chunks"
QDRANT_COLLECTION = "ncert_chunks"
MODEL_NAME = "sentence-transformers/all-MiniLM-L6-v2"

# Init
model = SentenceTransformer(MODEL_NAME)
mongo = MongoClient(MONGO_URI)
chunks_col = mongo[DB_NAME][COLLECTION]

qdrant = QdrantClient(host="localhost", port=6333)

def ensure_collection():
    if not qdrant.collection_exists(QDRANT_COLLECTION):
        qdrant.create_collection(
            collection_name=QDRANT_COLLECTION,
            vectors_config={
                "size": 384,
                "distance": "Cosine"
            }
        )


def ingest_to_qdrant():
    docs = list(chunks_col.find({}))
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
                    "subject": doc["subject"],
                    "chapter": doc["chapter"],
                    "source": doc["source"]
                }
            )
        )

    qdrant.upsert(
        collection_name=QDRANT_COLLECTION,
        points=points
    )

    print(f"✅ Ingested {len(points)} chunks into Qdrant")

# ---------- SEARCH API ----------

app = FastAPI()

class SearchQuery(BaseModel):
    query: str
    grade: int | None = None
    subject: str | None = None
    top_k: int = 5

@app.post("/search")
def search(query: SearchQuery):
    query_vector = model.encode(query.query).tolist()

    qdrant_filter = None
    if query.grade or query.subject:
        conditions = []

        if query.grade:
            conditions.append(
                FieldCondition(
                    key="grade",
                    match=MatchValue(value=query.grade)
                )
            )

        if query.subject:
            conditions.append(
                FieldCondition(
                    key="subject",
                    match=MatchValue(value=query.subject)
                )
            )

        qdrant_filter = Filter(must=conditions)

    search_result = qdrant.query_points(
        collection_name=QDRANT_COLLECTION,
        query=query_vector,
        limit=query.top_k,
        with_payload=True
    )

    results = []
    for point in search_result.points:
        results.append({
            "mongo_id": point.payload["mongo_id"],
            "score": point.score,
            "payload": point.payload
        })

    return {"results": results}


if __name__ == "__main__":
    ensure_collection()
    ingest_to_qdrant()
