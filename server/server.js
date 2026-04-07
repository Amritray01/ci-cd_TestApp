const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

// Production standard: Restrict CORS in actual prod, but open for dev/testing
app.use(cors());
app.use(express.json());

// Health Check Endpoint - Crucial for CI/CD and Load Balancers
app.use("/health", (req, res) => {
  res
    .status(200)
    .json({ status: "healthy", timestamp: new Date().toISOString() });
});

// Calculation Logic
app.post("/api/calculate", (req, res) => {
  const { num1, num2, operation } = req.body;

  if (typeof num1 !== "number" || typeof num2 !== "number") {
    return res.status(400).json({ error: "Inputs must be valid numbers" });
  }

  let result;
  switch (operation) {
    case "add":
      result = num1 + num2;
      break;
    case "subtract":
      result = num1 - num2;
      break;
    case "multiply":
      result = num1 * num2;
      break;
    case "divide":
      if (num2 === 0)
        return res.status(400).json({ error: "Cannot divide by zero" });
      result = num1 / num2;
      break;
    default:
      return res.status(400).json({ error: "Invalid operation" });
  }

  res.json({ result });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;