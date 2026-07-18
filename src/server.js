
const express=require('express');
const db=require('./config/db');
const cookieParser=require("cookie-parser");
const app = express();
require('dotenv').config();
const PORT = process.env.PORT || 3000;
const routers= require("./routes");
app.use(express.json());

///-----------------genreact token secret
// const crypto=require("crypto")
// console.log(crypto.randomBytes(32).toString("hex"))


app.use(cookieParser());

// -----make upload public http://localhost:5000/api/blogs/add/blogs_1782455867827.jpg
app.use("/api/blogs",express.static("./uploads/blogs"));

app.use("/api", routers);
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});