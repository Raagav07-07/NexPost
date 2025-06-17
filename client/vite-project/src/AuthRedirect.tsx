import Cookies from "js-cookie";
import { useEffect } from "react"
import { useNavigate } from "react-router-dom";
const authRedirect = () => {
    const navigate=useNavigate()
    useEffect(()=>{
        const params = new URLSearchParams(window.location.search);
    const token = params.get("token");
    console.log(token)
if(typeof token === "string"){
    Cookies.set("jwt",token,{
        expires:3,
        secure:false,
        sameSite:"Lax",
    });
    navigate('/');
}
else{
    navigate('/login');
}
    },[]);
  return (
    <div className="d-flex align-items-center justify-content-center">
      Hang on a SEC!
    </div>
  )
}

export default authRedirect
