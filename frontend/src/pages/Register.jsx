import {useState} from "react";
import {useNavigate} from "react-router-dom";

import api from "../api/api";

import "./Auth.css";
function Register(){

const navigate=useNavigate();
const [data,setData]=useState({

name:"",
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
await api.post(
"/auth/register",
data
);
alert("Registration successful");
navigate("/");
}
catch(error){

alert("Registration failed");

}
};
return(

<div className="auth-container">
<div className="auth-box">
<h1 className="auth-title">
Register
</h1>
<input

className="auth-input"

name="name"

placeholder="Name"

onChange={change}

/>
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
Register
</button>
<a

className="auth-link"

href="/"

>
Already have account?
</a>
</div>
</div>

)

}
export default Register;