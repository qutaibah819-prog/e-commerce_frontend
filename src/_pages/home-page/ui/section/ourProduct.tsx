import { ProductList } from "@/widgets/product/productList"
import { Suspense } from "react"


const OurProducts=()=>{
    
    return(
        <Suspense fallback={<p>loading. .....</p>}>
<ProductList/>
        </Suspense>
        
    )
}

export default OurProducts