const healthCheck = (req, res) => {
  res.status(200).json({
    status: "OK",
    service: "NCERT Doubt Solver Backend",
    timestamp: new Date().toISOString()
  });
};

module.exports = { healthCheck };
