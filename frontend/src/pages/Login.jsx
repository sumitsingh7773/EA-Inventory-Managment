import {useState} from "react";
import {useNavigate} from "react-router-dom";
import api from "../api/api";
import "./Auth.css";
function Login(){
const navigate=useNavigate();
const [data,setData]=useState({
email:"",
password:""

});

const change=(e)=>{

setData({

...data,

[e.target.name]:e.target.value

});

};
const submit=async()=>{
try{
const res=await api.post(
"/auth/login",
data
);
localStorage.setItem(
"token",
res.data.token
);
navigate("/dashboard");
}
catch(error){

alert("Invalid Login");

}
};
return(

<div className="auth-container">

<div className="auth-box">


<h1 className="auth-title">
Login
</h1>
<input

className="auth-input"

name="email"

placeholder="Email"

onChange={change}

/>


<input

className="auth-input"

name="password"

type="password"

placeholder="Password"

onChange={change}

/>
<button

className="auth-btn"

onClick={submit}

>
Login

</button>
<a 
className="auth-link"
href="/register"
>
Create Account
</a>
</div>
</div>

)

}
export default Login;