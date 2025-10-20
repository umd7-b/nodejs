const express = require("express");

const app = express();
const PORT = 8080;
app.get("/",(req,res)=>{
    res.send("Hello World") 
});
app.get("/tu", (req, res) => {
    res.send("Hello Tu")
});

app.listen(PORT,()=>{
    console.log(`My app is running on port: ${PORT}`);
});
