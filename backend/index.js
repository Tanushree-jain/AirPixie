const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// test route
app.get("/", (req, res) => {
  res.send("API Gateway is running");
});

app.listen(8080, () => console.log("Gateway running on 8080"));
