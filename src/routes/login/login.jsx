import "./login.scss";
import { Link , useNavigate} from "react-router-dom";
import { useContext, useState } from "react";

import {AuthContext} from "../../context/AuthContext.jsx"

import apiRequest from "../../lib/apiRequest.js"

function Login() {


  const navigate = useNavigate()
  const [error , setError] = useState("")
  const [isloading , setIsloading] = useState(false)

    const {updateUser} = useContext(AuthContext)

  const handleSubmit = async (e)=>{

    e.preventDefault()
    const formData = new FormData(e.target);
    

    const username = formData.get("username")
    const password = formData.get("password")

    
    setIsloading(true)
console.log(username,password)

try {

  const res = await apiRequest.post("/auth/login" ,{
    username ,
    password
  })  

 
updateUser(res.data)
  navigate("/")

  console.log("backend response" ,res.data)
  
} catch (err) {

  console.log(err);

 setError(err.response?.data?.message || "Something went wrong");
  
}
finally{
  setIsloading(false)
}
  }
  return (
    <div className="login">
      <div className="formContainer">
        <form onSubmit={handleSubmit}>
          <h1>Welcome back</h1>
          <input name="username" required min={3} max={20} type="text" placeholder="Username" />
          <input name="password" type="password" placeholder="Password" />
          <button disabled={isloading}>Login</button>
          {error && <span>{error}</span>}
          <Link to="/register">{"Don't"} you have an account?</Link>
        </form>
      </div>
      <div className="imgContainer">
        <img src="/bg.png" alt="" />
      </div>
    </div>
  );
}

export default Login;