const product=require("../model/product.model");
async function createProduct(req,res){
    try{
        const pro=await product.create(req.body);
        res.status(201).json({
            success:true,
            data:pro,
        })
    }
    catch(error){
    res.status(400).json({
        success:false,
        message:error.message,
    });
    }
}

async function getProducts(req,res){
  try{
    const pro=await product.find()
    res.status(200).json({
        success:true,
        count:pro.length,
        data:pro,
    })
  }
  catch(error){
res.status(400).json({
        success:false,
        message:error.message,
    });
  }
}

async function getProductById(req,res){
    try{
    const pro=await product.findById(req.params.id);
    if(!pro)
    {
        return res.status(404).json({
            success:false,
            message:"product not found",
        })
    }
    res.status(200).json({
        success:true,
        data:pro,
    })
    }
    catch(error){
        res.status(400).json({
        success:false,
        message:error.message,
    });
    }
}
async function updateProduct(req,res){
    try{
    const pro=await product.findByIdAndUpdate(req.params.id,req.body,{
      new:true,
      runValidators:true,
    });
    if(!pro)
    {
     return res.status(404).json({
            success:false,
            message:"product not found",
        })   
    }
    res.status(200).json({
        success:true,
        data:pro,
    })
    }
    catch(error){
        res.status(400).json({
        success:false,
        message:error.message,
    });
    }
}

async function deleteProduct(req,res){
    try{
     const pro=await product.findByIdAndDelete(req.params.id);
     if(!pro)
     {
          return res.status(404).json({
            success:false,
            message:"Product not found",
        })   
     }
     res.status(200).json({
        success:true,
        message:"Product Deleted Successfully"
     })
    }
    catch(error){
        res.status(400).json({
        success:flase,
        message:error.message,
    });
    }

}
module.exports={
    createProduct,getProducts, getProductById,updateProduct,deleteProduct
};