import React, { useContext } from 'react'
import { useParams } from 'react-router-dom'
import { myContext } from './context'

function BrandwiseView() {
    const {products}=useContext(myContext)
    const {brandname}=useParams()

    const brandProducts=products.filter(product=>product.brand===brandname)
    console.log(brandProducts)
  return (
    <div>
        <h3>Products from "{brandname.toUpperCase()}"</h3>
        {
            brandProducts.map(product=>
                <div style={{width:"250px",height:"autp",border:"1px solid black", borderRadius:"10px",boxShadow:"0px 0px 5px 2px grey", padding:"20px"}}>
                    <h2>{product.brand}</h2>
                    <img src={product.image} alt="" style={{width:"150px",height:"150px"}}/>
                    <h3>{product.shoe_name}</h3>
                    <h4>Size (US): {product.size}</h4>
                    <h4>Price: ${product.rate}</h4>
                    
                </div>)
        }
    </div>
  )
}

export default BrandwiseView