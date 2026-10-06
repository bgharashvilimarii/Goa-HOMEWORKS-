const products = [
  {
    id: 1,
    name: "Laptop",
    price: 2500,
    category: "Electronics",
    image: "laptop.jpg",
    description: "Powerful laptop for work and study"
  },
  {
    id: 2,
    name: "Smartphone",
    price: 1800,
    category: "Electronics",
    image: "smartphone.jpg",
    description: "Modern smartphone with high-quality camera"
  },
  {
    id: 3,
    name: "Headphones",
    price: 350,
    category: "Audio",
    image: "headphones.jpg",
    description: "Wireless headphones with noise cancellation"
  },
  {
    id: 4,
    name: "Keyboard",
    price: 250,
    category: "Accessories",
    image: "keyboard.jpg",
    description: "Mechanical keyboard for comfortable typing"
  },
  {
    id: 5,
    name: "Mouse",
    price: 120,
    category: "Accessories",
    image: "mouse.jpg",
    description: "Ergonomic wireless mouse"
  },
  {
    id: 6,
    name: "Smart Watch",
    price: 650,
    category: "Wearables",
    image: "smartwatch.jpg",
    description: "Smart watch with fitness tracking features"
  },
  {
    id: 7,
    name: "Tablet",
    price: 1200,
    category: "Electronics",
    image: "tablet.jpg",
    description: "Lightweight tablet for entertainment and work"
  },
  {
    id: 8,
    name: "Monitor",
    price: 950,
    category: "Electronics",
    image: "monitor.jpg",
    description: "27-inch Full HD monitor"
  },
  {
    id: 9,
    name: "Gaming Chair",
    price: 800,
    category: "Furniture",
    image: "gaming-chair.jpg",
    description: "Comfortable gaming chair with adjustable backrest"
  },
  {
    id: 10,
    name: "Bluetooth Speaker",
    price: 300,
    category: "Audio",
    image: "speaker.jpg",
    description: "Portable speaker with powerful sound"
  }
];

const del1 = document.querySelector("#del1")
del1.addEventListener("click" , () => {
    del1.parentElement.remove()
})

const del2 = document.querySelector("#del2")
del2.addEventListener("click" , () => {
    del2.parentElement.remove()
})

const del3 = document.querySelector("#del3")
del3.addEventListener("click" , () => {
    del3.parentElement.remove()
})

const del4 = document.querySelector("#del4")
del4.addEventListener("click" , () => {
    del4.parentElement.remove()
})

const del5 = document.querySelector("#del5")
del5.addEventListener("click" , () => {
    del5.parentElement.remove()
})

const del6 = document.querySelector("#del6")
del6.addEventListener("click" , () => {
    del6.parentElement.remove()
})

const del7 = document.querySelector("#del7")
del7.addEventListener("click" , () => {
    del7.parentElement.remove()
})

const del8 = document.querySelector("#del8")
del8.addEventListener("click" , () => {
    del8.parentElement.remove()
})

const del9 = document.querySelector("#del9")
del9.addEventListener("click" , () => {
    del9.parentElement.remove()
})

const del10 = document.querySelector("#del10")
del10.addEventListener("click" , () => {
    del10.parentElement.remove()
})



const addbtn = document.querySelector(".addbtn")
const row3 = document.querySelector(".row3")

addbtn.addEventListener("click" , function()  {
    const product = document.createElement("div")
    const name = document.createElement("h1")
    name.textContent = "Pc"
    const price = document.createElement("h1")
    price.textcontext = "2500"
    const category = document.createElement("h2")
    category.textContent = "Category: electronics"
    const description = document.createElement("p")
    description.textContext = "Lightweight tablet for entertainment and work"
    const button = document.createElement("button")
    button.textContent = "delate"

    product.appendChild(name)
    product.appendChild(price)
    product.appendChild(category)
    product.appendChild(description)
    product.appendChild(button)
    row3.appendChild(product)

    button.addEventListener("click" , () => {
        button.parentElement.remove();
    })

    products.push(product)
})

