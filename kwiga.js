const express=require ("express");
const mysql=require("mysql2");
const cors=require("cors");
const PORT=5000;
const app=express();
app.use=(express.json());
app.use=(cors());

//connection
db=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'',
    database:'secret'
});
db.connect((err)=>{
    if (err)throw err
    console.log("database connection is successfully");
});

//get == api
app.get('/create',(req,res)=>{
    const query="SELECT * FROM super";
    db.query(query,(err,results)=>{
        if (err) throw err
        res.send(results);
 });
});
// post == api
app.post('/select',(req,res)=>{
    const{name,email}= req.body;
    const sql="INSERT INTO super (name,email) VALUES(?,?)";
    db.query(sql,[name,email],(err)=>{
        if(err){
            return res.status(500).json("message:err");
        };
        return res.status(200).json({message:"insert success"});
    });
});



app.listen(PORT,()=>{
console.log(`server is running on http://localhost:${PORT}`)
});