import { getAllProduct } from "@/shared/api/product";
import { ProductCard } from "./productCard";



export async function ProductList () {

   try{
const products=await getAllProduct()
    
    
  

  if(!products?.length){
      return <p> no product yet</p>
    }

  
  

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 w-[90%] mx-auto py-[100px]">
      {products.map((product,ind) => (
        <ProductCard key={ind} product={product} />
      ))}
    </div>
  )
   }catch(err){
    <p>some thing went error </p>
   }
}
