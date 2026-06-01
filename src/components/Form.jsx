import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import React,{useState} from "react";
import axios from "axios";

 export default function Form() {
    const [name,setName] =useState("");
    const [email,setEmail] =useState("");
     const [password,setPassword] =useState("");
    const [phone,setPhone] =useState("");


    const Navigate =useNavigate();
    const addButton = () =>{
        if(!name || !email || !password || !phone){
            alert("please fill all fieled 🙏🙏")
            return;
        };
        axios.post("http://localhost:8000/register", {
            name,
            email,
            password,
            phone
        })
        .then((res)=>{
            alert('success');
            setName("");
            setEmail("");
            setPassword("");
            setPhone("");
           Navigate("/dashboard")
        })
        .catch((err)=>{
            console.error(err);
            alert("insert failed");
        });
    };
    return(
        <div>
            <div className="bg-violet-400 w-1/2 mx-auto rounded-2xl text-center mt-30">
                <h1 className="font-bold text-2xl">Here you can insert person you want</h1><br />
                <label>Name:</label><br />
                <input type="text" className="bg-gray-400 rounded-2xl border py-1 px-20" value={name} onChange={(e)=>setName(e.target.value)} /> <br />
                <label>Email:</label><br />
                <input type="text" className="bg-gray-400 rounded-2xl border py-1 px-20" value={email} onChange={(e)=>setEmail(e.target.value)} /> <br />
                 <label>Password:</label><br />
                <input type="text" className="bg-gray-400 rounded-2xl border py-1 px-20" value={password} onChange={(e)=>setPassword(e.target.value)} /> <br />
                <label >phone:</label><br />
                <input type="phone" className="bg-gray-400 rounded-2xl border py-1 px-20" value={phone} onChange={(e)=>setPhone(e.target.value)}/> <br />
                <button className="border rounded bg-green-400 mt-5 m-5 py-1 px-10" onClick={addButton} >Add_user</button>
                <Link to="/dashboard">Go to Dashboard</Link>
            </div>
        </div>
    )
 }