import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function ct() {
const[name,setName]=useState("");
const[email,setEmail]=useState("");
const[Phone,setPhone]=useState("");
const[Password,setPassword]=useState("");

const navigate=useNavigate("");
const addButton = () =>{
if(!name || !email || !phone || !password);
alert("pls complete all field🐤🐥🙏🙏");
return;
};

axios.post(" http://localhost:8000/register",{
name,
    email,
    phone,
    password
})
.then((res)=>{
    alert('success');
setName("");
setEmail("");
setPhone("");
setPassword("");
navigate("/dashboard");
})
.catch((err)=>{
    console.error(err);
    alert("insert failed 🤷‍♀️🤷‍♀️🤷‍♂️🤷‍♀️")
});

return(
    <div>
        <h1>insert user here👨‍👩‍👧‍👧👨‍👩‍👦‍👦👨‍👩‍👧</h1><br />
        <label > name:</label>
        <input type="text"value={name}onChange={(e)=>setName (e.target.value)} /> <br />
        <label > email:</label>
        <input type="text"value={email}onChange={(e)=>setEmail (e.target.value)} /> <br />
        <label > phone:</label>
        <input type="number"value={phone}onChange={(e)=>setPhone (e.target.value)} /> <br />
        <label > password:</label>
        <input type="password"value={password}onChange={(e)=>setPassword (e.target.value)} /> <br />
        <button onClick={addButton}>ADD</button>
    </div>
)
}