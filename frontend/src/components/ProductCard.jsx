function ProductCard({product}){


return (

<div>


<h3>
{product.name}
</h3>


<p>
Category : {product.category}
</p>


<p>
Price : ₹{product.price}
</p>


<p>
Stock : {product.quantity}
</p>


</div>

)

}


export default ProductCard;