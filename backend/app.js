const express = require("express");
const connectdb=require("./config/dbconfig");
const employer_routes= require("./routes/employer_routes");
const http = require("http");
const app = express();
const cors=require('cors');
connectdb();
app.use(express.json());
app.get("/", (req, res) => {
  res.send("Mongodb connected! 🚀");
});
app.use(cors({
  origin: "http://localhost:3000", 
  credentials: true
}));
app.use('/api/user', employer_routes);
app.listen(8080, () => {
  console.log("Server running at http://localhost:8080");
});
