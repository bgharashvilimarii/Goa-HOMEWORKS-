const products = [
  { id: 1, name: "Laptop", price: 1200, inStock: true },
  { id: 2, name: "Phone", price: 800, inStock: false },
  { id: 3, name: "Headphones", price: 150, inStock: true }
]

function MyComponent() {
  let newproducts = products.map((cur,i) => {
    return (
      <div key={i}>
        <h1>Name: {cur.name}</h1>
        <p>Price: {cur.price}</p>
        <p>{cur.inStock ? "In Stock" : "Out Of Stock"}</p>
        <button>Add To Cart</button>
      </div>
    )
  })
  return newproducts

}

export default MyComponent;