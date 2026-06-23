const Product=require("../models/Product");



const createProduct=async(req,res)=>{


const product =
await Product.create(req.body);


res.json(product);


}




const getProducts=async(req,res)=>{


const products =
await Product.find();


res.json(products);


}





const getSingleProduct=async(req,res)=>{


const product =
await Product.findById(
req.params.id
);


res.json(product);


}





const updateProduct=async(req,res)=>{


const product =
await Product.findByIdAndUpdate(

req.params.id,

req.body,

{
new:true
}

);


res.json(product);


}





const deleteProduct=async(req,res)=>{


await Product.findByIdAndDelete(
req.params.id
);



res.json({

message:"Product deleted"

});


}





module.exports={

createProduct,

getProducts,

getSingleProduct,

updateProduct,

deleteProduct

};