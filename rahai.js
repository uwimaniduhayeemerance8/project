const express=require("express");
const mysql= require("mysql2");
const cors=require("cors");
const app=express();
const PORT=7000;

app.use(cors());
app.use(express.json());

//===connection==
 db=mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"",
    database:"rahai"
 });
 db.connect((err)=>{
    if(err)throw err;
    console.log("database connection is successfull");
 });
 //==get api==
 app.get("/customer",(req,res)=>{
    const sql="SELECT * FROM countrystate";
    db.query(sql,(err,results)=>{
        if (err){
return res.status(500).json("message:error.err");
        };
        res.send(results);

        });
 });






 app.listen(PORT,()=>{
    console.log(`server is running on http://localhost:${PORT}`);
 });
