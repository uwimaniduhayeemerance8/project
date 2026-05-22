const express =require("express");
const mysql =require("mysql2");
const cors =require("cors");

const app =express();
const PORT =8000;
app.use(cors());
app.use(express.json());
//connection
db=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'',
    database:'school'
})
db.connect((err)=>{
    if(err)throw err;
    console.log("connected");
});

// =====get api======
app.get("/users",(req,res)=>{
    const sql ="SELECT * FROM users";
    db.query(sql,(err,results)=>{
     if(err){
        return res.status(500).send({message: "users not gotten"});
     };
     res.send(results);
    });
});

// ======== post api======
app.post('/insert',(req,res)=>{
    const {name,email,password}=req.body;
    const query="INSERT INTO users (name,email,password) VALUES(?,?,?)";
    db.query(query,[name,email,password],(err)=>{
        if(err){
            return res.status(500).send("message:error.err");
        };
        return res.status(200).send({message:"inserted ok ok ok ok ok "});
    });
});

// ==== delete api====
app.delete("/remove/:id",(req,res)=>{
    const id =req.params.id;
    const sql ="DELETE FROM users WHERE id = ?";
    db.query(sql,[id],(err)=>{
    if(err){
        return res.status(500).send("user not deleted:",err);
    };
    return res.status(200).send({message: "user deleted well"});
    });
});

// ====update api======
app.put("/edit/:id",(req,res)=>{
      const id =req.params.id;
    const {name,email,password} =req.body;
    const sql ="UPDATE users SET name = ?, email = ?, password = ? WHERE id = ?";
    db.query(sql,[name,email,password,id],(err,result)=>{
        if(err){
            return res.status(500).send("user not edited:",err);
        };
        if(result.affectedRows ==0){
            return res.status(404).send("user not found:",err);
        }
        else{
            return res.status(200).send({message: "user edited sana"});
        };
    });
});
app.listen(PORT,()=>{
    console.log(`server is running on http://localhost:${PORT}`)
});