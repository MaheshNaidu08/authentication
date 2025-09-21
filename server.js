const express = require("express");
const bodyParser = require("body-parser");

const authRoutes = require("./routes/auth");

const app = express();
const PORT = 5000;

app.use(bodyParser.json());

// routes
app.use("/", authRoutes);

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
