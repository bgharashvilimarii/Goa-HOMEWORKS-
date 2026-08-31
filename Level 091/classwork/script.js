// const paper = document.querySelector(".paper")
// const rock = document.querySelector(".rock")
// const Scissers = document.querySelector(".Scissers")

let mywin = 0
let mylose = 0
let mydraw = 0

let pcwin = 0
let pclose = 0
let pcdraw = 0

function fun(mypick) {
    const pick = ['paper' , 'rock' , 'scissers']
    const num = Math.floor(Math.random() * 3)
    const pcpick = pick[num]

if(mypick === pcpick){
    mydraw += 1
    pcdraw += 1
}else if (
    (mypick === "rock" && pcpick === "scissers") || 
    (mypick === "paper" && pcpick === "rock") ||
    (mypick === "scissers" && pcpick === "paper")
){
    mywin += 1
    pclose += 1
}else {
    mylose += 1
    pcwin += 1
}

document.getElementById('mywin').innerText = mywin
document.getElementById('mylose').innerText = mylose
document.getElementById('mydraw').innerText = mydraw

document.getElementById('pcwin').innerText = pcwin
document.getElementById('pclose').innerText = pclose
document.getElementById('pcdraw').innerText = pcdraw
}