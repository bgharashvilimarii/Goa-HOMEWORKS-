const maindiv = document.querySelector("#maindiv")
fetch("https://fakestoreapi.com/products")
    .then((response) => response.json())
    .then((data) => {
        for (const prod of data) {
            const proddiv = document.createElement("div")
            proddiv.innerHTML = `
                <img src="${prod.image}" width="100">
                <h2>${prod.title}</h2>
                <p>Price: $${prod.price}</p>
                <p>Category: ${prod.category}</p>
                <p>Rating: ${prod.rating.rate}</p>
                <button id="addbtn">Add</button>
            `
            const cart = document.getElementById("cart")
            const addbtn = proddiv.querySelector("#addbtn")
            addbtn.addEventListener("click", () => {
                if (cart.innerHTML.includes(prod.title)) {
                    return // arfers ar abrunebs da ubralod acherebs funkcias
                }
                const addprod = document.createElement("div")
                addprod.innerHTML = `
                    <img src="${prod.image}" width="100">
                    <h3>${prod.title}</h3>
                    <p>Price: $${prod.price}</p>
                    <button id="delbtn">Delete</button>
                `
                const delbtn = addprod.querySelector("#delbtn")
                delbtn.addEventListener("click", () => {
                    addprod.remove()
                })
                cart.appendChild(addprod)
            })
            maindiv.appendChild(proddiv)
        }
    })





