const express = require("express");
const app = express();

app.use(express.json());

app.get("/health", (req, res)=>{
    res.send("Server is healthy");
})

const authRoutes = require("./routes/auth.routes");
app.use("/api/auth", authRoutes);

module.exports = app;