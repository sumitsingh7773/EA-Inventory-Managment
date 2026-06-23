import {useEffect,useState} from "react";
import {useNavigate,useParams} from "react-router-dom";

import api from "../api/api";

import "./Product.css";
function EditProduct(){
const {id}=useParams();
const navigate=useNavigate();
const [product,setProduct]=useState({

name:"",
category:"",
price:"",
quantity:""

});
useEffect(()=>{

loadProduct();

},[]);
const loadProduct=async()=>{
const res=await api.get(
`/products/${id}`
);
setProduct(res.data);
};
const change=(e)=>{

setProduct({

...product,

[e.target.name]:e.target.value

});

};
const update=async()=>{
await api.put(

`/products/${id}`,

product

);
navigate("/dashboard");
};
return(

<div className="product-container">
<div className="product-box">
<h1 className="product-title">

Edit Product

</h1>
<input

className="product-input"

name="name"

value={product.name}

onChange={change}

/>
<input

className="product-input"

name="category"

value={product.category}

onChange={change}

/>
<input

className="product-input"

name="price"

value={product.price}

onChange={change}

/>
<input

className="product-input"

name="quantity"

value={product.quantity}

onChange={change}

/>
<button

className="product-btn"

onClick={update}

>

Update Product

</button>
</div>
</div>

)

}
export default EditProduct;