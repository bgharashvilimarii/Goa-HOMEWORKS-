const input = document.querySelector("#input");
const result = document.querySelector("#result");

document.addEventListener("keydown" , function(e) {
    if (e.key === "Enter"){
        result.textContent = "you click Enter"
    }else(
        result.textContent = "you should click Enter"
    )

})


// const result1 = document.querySelector("#result1");

// document.addEventListener("keydown" , function(event) {
//     result1.textContent = "you click " + event.key
    
// })