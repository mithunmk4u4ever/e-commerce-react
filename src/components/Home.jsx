import React, { useContext, useState } from 'react'
import { myContext } from './context'
import { Link, useNavigate } from 'react-router-dom'

function Home() {
    const { products, setProducts, cart, setCart, login } = useContext(myContext)
    const [sortByPrice, setSortByPrice] = useState(products)
    const [searchQuery, setSearchQuery] = useState("")

    const navigate = useNavigate()

    function handleAddToCart(product) {
        if (!login) {
            return alert("Please login to add products to cart")
        }
        if (cart.includes(product)) {
            return alert("Product already in cart")
        }
        setCart([...cart, product])
    }

    const brands = [...new Set(products.map(product => product.brand))]
    console.log(brands)

    function handleChange(e) {
        const selectedBrand = e.target.value
        navigate(`/products/${selectedBrand}`)
    }

    function handleSortByPrice(e) {
        const sortOrder = e.target.value
        sortOrder === "low-to-high" ?
            setProducts([...products].sort((a, b) => a.rate - b.rate))
            :
            setProducts([...products].sort((a, b) => b.rate - a.rate))
    }

    function handleSearch(e){
        setSearchQuery(e.target.value)
        const query=e.target.value.toLowerCase()
        const filteredProducts=products.filter(product=>
            product.shoe_name.toLowerCase().includes(query) ||
            product.brand.toLowerCase().includes(query)
            )
            setProducts(filteredProducts?filteredProducts:products)
    }
    return (
        <div>
            <div>
                <Link to={"/cart"}>Cart</Link>
                <select name="" id="" onChange={handleChange}>
                    <option value="">select brand</option>
                    {
                        brands.map(brand =>
                            <option value={brand}>{brand}</option>
                        )
                    }
                </select>

                <span>
                    Sort by:
                    <select name="" id="" onChange={handleSortByPrice}>
                        <option value="low-to-high">Low to High</option>
                        <option value="high-to-low">High to Low</option>
                    </select>
                </span>

                <input type="text" value={searchQuery} placeholder='search...' onChange={handleSearch} />

            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", justifyContent: "center", alignItems: "center" }}>
                {
                    products.map(product =>
                        <div style={{ width: "250px", height: "autp", border: "1px solid black", borderRadius: "10px", boxShadow: "0px 0px 5px 2px grey", padding: "20px" }}>
                            <h2>{product.brand}</h2>
                            <img src={product.image} alt="" style={{ width: "150px", height: "150px" }} />
                            <h3>{product.shoe_name}</h3>
                            <h4>Size (US): {product.size}</h4>
                            <h4>Price: ${product.rate}</h4>
                            <button onClick={() => handleAddToCart(product)}>Add To Cart</button>
                        </div>
                    )
                }
            </div>
        </div>
    )
}

export default Home