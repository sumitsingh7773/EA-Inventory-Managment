import {useState} from "react";
import {useNavigate} from "react-router-dom";

import api from "../api/api";

import "./Product.css";


function AddProduct(){

const navigate=useNavigate();


const [product,setProduct]=useState({

name:"",
category:"",
price:"",
quantity:""

});


const change=(e)=>{

setProduct({

...product,

[e.target.name]:e.target.value

});

};



const save=async()=>{


await api.post(
"/products",
product
);


navigate("/dashboard");


};



return(

<div className="product-container">


<div className="product-box">


<h1 className="product-title">

Add Product

</h1>



<input

className="product-input"

name="name"

placeholder="Product Name"

onChange={change}

/>



<input

className="product-input"

name="category"

placeholder="Category"

onChange={change}

/>



<input

className="product-input"

name="price"

placeholder="Price"

onChange={change}

/>



<input

className="product-input"

name="quantity"

placeholder="Quantity"

onChange={change}

/>




<button

className="product-btn"

onClick={save}

>

Save Product

</button>



</div>


</div>

)

}


export default AddProduct;