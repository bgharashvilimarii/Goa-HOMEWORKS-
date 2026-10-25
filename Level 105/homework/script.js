const maindiv = document.querySelector("#maindiv")
const search = document.querySelector("#search")
const cart = document.querySelector("#cart")
let products = []

fetch("https://fakestoreapi.com/products")
    .then(response => response.json())
    .then(data => {
        products = data
        showProducts(products)
    });
function showProducts(data) {
    maindiv.innerHTML = ""
    for (const prod of data) {
        const proddiv = document.createElement("div")

        proddiv.innerHTML = `
            <img src="${prod.image}" width="100">
            <h2>${prod.title}</h2>
            <p>Price: $${prod.price}</p>
            <p>Category: ${prod.category}</p>
            <p>Rating: ${prod.rating.rate}</p>
            <button class="addbtn">Add</button>
        `
        const addbtn = proddiv.querySelector(".addbtn")
        addbtn.addEventListener("click", () => {
            if (cart.innerHTML.includes(prod.title)) {
                return 
            }

            const addprod = document.createElement("div")
            addprod.innerHTML = `
                <img src="${prod.image}" width="100">
                <h3>${prod.title}</h3>
                <p>Price: $${prod.price}</p>
                <button class="delbtn">Delete</button> `

            const delbtn = addprod.querySelector(".delbtn")
            delbtn.addEventListener("click", () => {
                addprod.remove()
            })

            cart.appendChild(addprod)
        })

        maindiv.appendChild(proddiv)
    }
}

search.addEventListener("input", () => {
    const value = search.value.toLowerCase();

    const filteredProducts = products.filter(prod =>
        prod.title.toLowerCase().includes(value)
    )

    showProducts(filteredProducts);
})
