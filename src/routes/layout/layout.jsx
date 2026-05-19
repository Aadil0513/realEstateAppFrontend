import "./layout.scss";
import Navbar from "../../components/navbar/Navbar"
import { Navigate, Outlet } from "react-router-dom";
import { useContext, useEffect } from "react";
import { AuthContext } from "../../context/AuthContext";

function Layout() {
  
useEffect(()=>{
  console.log("first")
},[])
  return (
    <div className="layout">
      <div className="navbar">
        <Navbar />
      </div>
      <div className="content">
        <Outlet/>
      </div>
    </div>
  );
}

function RequireAuth() {
  const {currentUser, updateUser} = useContext(AuthContext);

useEffect(()=>{
  console.log("first")
},[])
  // if(!currentUser){
  //   <Navigate to="/login"/>
  // }

  return (
    !currentUser? (
      <Navigate to="/login"/>
        ) : (
    <div className="layout">
      <div className="navbar">
        <Navbar />
      </div>
      <div className="content">
        <Outlet/>
      </div>
    </div>
  ));
}


export {Layout, RequireAuth};