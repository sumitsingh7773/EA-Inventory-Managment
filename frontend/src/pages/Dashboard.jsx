import {useEffect,useState} from "react";
import {useNavigate} from "react-router-dom";

import api from "../api/api";
import Navbar from "../components/Navbar";

import "./Dashboard.css";


function Dashboard(){

const navigate=useNavigate();

const [products,setProducts]=useState([]);
const [search,setSearch]=useState("");

useEffect(()=>{
loadProducts();
},[]);


const loadProducts=async()=>{

const res=await api.get("/products");

setProducts(res.data);

};


const deleteProduct=async(id)=>{

await api.delete(`/products/${id}`);

loadProducts();

};


return (

<div className="dashboard-container">

<Navbar/>

<div className="dashboard-content">

<div className="dashboard-header">

<h1 className="dashboard-title">
EA Inventory Dashboard
</h1>

<button 
className="add-btn"
onClick={()=>navigate("/add-product")}
>
+ Add Product
</button>

</div>


<input
className="search-box"
placeholder="Search Product"
onChange={(e)=>setSearch(e.target.value)}
/>


<div className="product-grid">

{
products
.filter(product=>
product.name.toLowerCase()
.includes(search.toLowerCase())
)
.map(product=>(

<div 
className="product-card"
key={product._id}
>

<h2 className="product-name">
{product.name}
</h2>

<p className="category">
Category: {product.category}
</p>

<p className="price">
₹ {product.price}
</p>

<p className="stock">
Stock: {product.quantity}
</p>


<div className="action-buttons">

<button
className="edit-btn"
onClick={()=>navigate(`/edit-product/${product._id}`)}
>
Edit
</button>


<button
className="delete-btn"
onClick={()=>deleteProduct(product._id)}
>
Delete
</button>

</div>

</div>

))

}

</div>

</div>

</div>

);

}

export default Dashboard;