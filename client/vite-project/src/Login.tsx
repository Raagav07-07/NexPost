import axios from "axios";
import { useState, useEffect, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./authContext";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import "./Login.css";
function Login() {
  const handlelogin = (event: FormEvent) => {
    console.log(event);
    event.preventDefault();
    axios.get("http://localhost:8000/auth/twitter");
  };
  return (
    <div className="d-flex vh-100 bg-log">
      <div className=" col-6 d-flex align-items-center justify-content-center">
        <div className="d-flex flex-column align-items-center rounded justify-content-center h-75 w-50 bg-white bg-opacity-25 p-2">
          <img src="../public/vecteezy_twitter-png-icon_16716467.png" className="img-fluid h-10 w-25"/>
          <h5>Oauth Verification</h5>
          <a
          className="btn btn-primary mx-2"
          href="http://localhost:8000/auth/twitter"
        >
          Login with Twitter
        </a></div>
      </div>
      <div className="col-6 d-flex align-items-center justify-content-end">
        <div className="col-md-7 mx-3">
          <h3>Generate , Schedule , Tweeted ! </h3>
          <h4>Happy Tweeting</h4>
        </div>
      </div>
    </div>
  );
}

export default Login;
