const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");


const app = express();


app.use(cors());

app.use(express.json());



// MongoDB
connectDB();



// TEST ROUTE
app.get("/", (req,res)=>{

    res.send("Inventory API Running");

});



// APIs

app.use(
    "/api/auth",
    require("./routes/authRoutes")
);


app.use(
    "/api/products",
    require("./routes/productRoutes")
);



const PORT = process.env.PORT || 5000;


app.listen(PORT,()=>{

console.log(`Server running on ${PORT}`);

});