const input = document.getElementById("input");
const btn = document.getElementById("btn");
const tr = document.getElementById("try");
const hint = document.getElementById("hint");
const gbtn = document.getElementById("gbtn");

let num = Math.floor(Math.random() * 100) + 1
let count = 5

gbtn.addEventListener("click", () => {
    const invalue = Number(input.value)
    if(invalue === num) {
        hint.textContent = "Correct!"
        input.style.display = "none"
        gbtn.style.display = "none"
    }else if(invalue > num) {
        hint.textContent = "Too High!"
        count--
        tr.textContent = `you left ${count} tries`
    }else {
        hint.textContent = "Too Low!"
        hint.style.display = "block"
        count--
        tr.textContent = `you left ${count} tries`
    }
    if(count === 0) {
        tr.textContent= "You lose!"
        hint.style.display = "none"
        input.style.display = "none"
        gbtn.style.display = "none"
    }
})


btn.addEventListener("click", () => {
    num = Math.floor(Math.random() * 100) + 1
    count = 5
    input.style.display = "inline"
    gbtn.style.display = "inline"
    hint.style.display = "inline"
    input.value = ""
    hint.textContent = ""
    

    tr.textContent = `you have ${count} tries`

})
console.log(num)