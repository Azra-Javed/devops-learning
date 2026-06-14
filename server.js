const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("Node.js application is running on EC2!");
});

app.get("/api/users", (req, res) => {
  res.json([
    { id: 1, name: "Ali" },
    { id: 2, name: "Ahmed" },
  ]);
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
