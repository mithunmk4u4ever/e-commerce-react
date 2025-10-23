import React, { useContext } from 'react'
import { myContext } from './context'

function Cart() {
    const {cart,setCart}=useContext(myContext)

    function handleIncrement(id){
        const updatedCart=cart.map(product=>{
            if(product.id===id){
                return {...product,qty:product.qty?product.qty+1:2}
            }
            return product
        })
        setCart(updatedCart)
    }
    function handleDecrement(id){
        const updatedCart=cart.map(product=>{
            if(product.id===id){
                return {...product,qty:product.qty&&product.qty>1?product.qty-1:1}
            }
            return product
        })
        setCart(updatedCart)
    }

    const totalAmount=cart.reduce((total,product)=>total+product.rate*(product.qty||1),0)
  return (
    <div style={{display:"flex",flexWrap:"wrap",gap:"20px",justifyContent:"center",alignItems:"center"  }}>
        {
            cart.map(product=>
                <div style={{width:"250px",height:"autp",border:"1px solid black", borderRadius:"10px",boxShadow:"0px 0px 5px 2px grey", padding:"20px"}}>
                    <h2>{product.brand}</h2>
                    <img src={product.image} alt="" style={{width:"150px",height:"150px"}}/>
                    <h3>{product.shoe_name}</h3>
                    <h4>Size (US): {product.size}</h4>
                    <h4>Price: ${product.rate*(product.qty||1)}</h4>
                    <button onClick={()=>handleIncrement(product.id)}>+</button>
                    <p>{product.qty||1}</p>
                    <button onClick={()=>handleDecrement(product.id)}>-</button>
                    {/* <button onClick={()=>handleAddToCart(product)}>Add To Cart</button> */}
                </div>)
        }
        <h1>Cart Total: {totalAmount}</h1>
    </div>
  )
}

export default Cart