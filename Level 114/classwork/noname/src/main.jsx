import { createRoot } from 'react-dom/client'


// გაქვს შემდეგი პროდუქტები:
const products = [
  { id: 1, name: "Laptop", price: 1200, inStock: true },
  { id: 2, name: "Phone", price: 800, inStock: false },
  { id: 3, name: "Headphones", price: 150, inStock: true }
];

let product = products.map((cur,i) => {
  return <div>
    <p key ={i}>Name: {cur.name}</p>
    <p>price: {cur.price}</p>
    <p>{cur.inStock == true ? "Available" : "Out of Stock"}</p>
    {cur.inStock && <button onClick = {() => {console.log(cur.name)}}>Add To Cart</button>}

  </div>
})

createRoot(document.getElementById("root")).render(product)