const name = document.querySelector("#name");
const surname = document.querySelector("#surname");
const email = document.querySelector("#email");
const phnumber = document.querySelector("#phnumber");



const addbtn = document.querySelector("#addcont");
const newcontdiv = document.querySelector("#personcontdiv");

const contarray = [];
const renderContacts = () => {
    newcontdiv.innerHTML = "";

    contarray.forEach((cont, index) => {
        newcontdiv.innerHTML += `
            <div class="cont">
                <p>${cont.name}</p>
                <p>${cont.surname}</p>
                <p>${cont.email}</p>
                <p>${cont.phone}</p>
                <button onclick="delcont(${index})">Delete</button>
            </div>`;
    });
};

const newcontact = () => {

    contarray.push({
        name: name.value,
        surname: surname.value,
        email: email.value,
        phone: phnumber.value
    });

};
const delcont = (index) => {
    contarray.splice(index, 1);
    renderContacts();
};

addbtn.addEventListener("click", (event) => {
    event.preventDefault()


    newcontact();
    renderContacts();
});



// const renderProducts = () => {
//     productsDiv.innerHTML = "";

//     for(const product of products) {
//         productsDiv.innerHTML += `
//             <div class="product" style="padding: 10px; border: 3px dashed black">
//                 <img src="./images/JavaScript.jpg" alt="product" width="300px">
//                 <h3>${product.name}</h3>
//                 <p>Category: ${product.category}</p>
//                 <p>Description: ${product.description}</p>
//                 <p>Price: <b>${product.price}$</b></p>
//                 <button onclick="deleteProduct(${product.id})">Delete</button>
//             </div>
//         `
//     }
// }


