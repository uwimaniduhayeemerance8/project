import { Routes,Route, BrowserRouter } from "react-router-dom";
import Form from "./components/Form";
import Dashboard from "./components/Dashboard";
import Bar from "./components/Bar";
import Login from "./components/Login";
import Services from "./components/Services";
import Ct from "./components/Ct";
export default function App() {
  return(
    <BrowserRouter>
    <Bar/>
    <Routes>
  <Route path="/" element={<Form />} />
   <Route path="/dashboard" element={<Dashboard />}/> 
   <Route path="/Service" element={<Services/>}/>
   <Route path="/Login" element={<Login />}/> 
   <Route path="/form" element={<Form />} />
   <Route path="/Ct" element={<Ct />} />
    </Routes>
    </BrowserRouter>
  )
}
