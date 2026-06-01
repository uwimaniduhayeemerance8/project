import { Link } from "react-router-dom";
export default function Bar(){
    return(
        <>
        <div className="bg-violet-300 text-center justify-center flex gap-5 p-3">
        
              <Link to="/login" className="bg-violet-300 mx-auto px-2xl "><button>Login</button></Link>
          <Link className="bg-violet-300 mx-auto px-2xl " to="/service"><button>Services</button></Link>
         <Link to="/Ct">Other</Link>
        </div>
        </>
    )
}