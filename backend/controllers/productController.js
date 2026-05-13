import products from "../models/Products.js";

// create a new product

export const createProduct = async (req,res)=>{
     try {
        const product = await products.create(req.body);
        res.json({
         message:"product created succesfuly",
         product,
        })
     } catch (error) {
        res.status(500).json({message:"Server error",error})
     }
}

export const getProduct = async (req,res)=>{
     try {

      const {search,category}= req.query ;
      let filter = {}
      if(search){
        filter.title={$regex:search,$options:"i"};   
         }
         if(category){
          filter.category = category
         }
       const product = await products.find(filter).sort({createdAt:-1});
       res.json(product)
     } catch (error) {
        res.status(500).json({message:"Server error",error})
     }
}

export const updateProduct = async (req,res)=>{
     try {
       const updated = await products.findByIdAndUpdate(
         req.params.id,
         req.body,
         {new:true}
       ) ;
       res.json({
         message: "product updated successfuy",
         updated
     })
     } catch (error) {
        res.status(500).json({message:"Server error",error})
     }
}

export const deleteProduct = async (req,res)=>{
     try {
       const product = await products.findByIdAndDelete(
         req.params.id,
       ) ;
       res.json({
         message: "product Deleted successfuy",
     })
     } catch (error) {
        res.status(500).json({message:"Server error",error})
     }
}