const form = document.querySelector("form")
const p1 = document.getElementById("p1")
const p2 = document.getElementById("p2")
const p3 = document.getElementById("p3")
const txt = document.getElementById("txt")
const datee = document.getElementById("data")
const img = document.getElementById("img")
const locc = document.getElementById("locatt")
const gitlink = document.getElementById("gitlink")

const showuser = (data) => {
    console.log(data)
    let date = data.created_at
    let normaldate = new Date(date).toLocaleString("en-US")
    
    img.innerHTML = `<img src="${data.avatar_url}">`
    
    txt.innerHTML = `
    <h2>${data.name}</h2>
    <p id="p4">${data.login}</p>
    <p id="bio">${data.bio ? data.bio : "No bio available"}</p>
    `
    
    datee.textContent = `${normaldate}`
    p1.textContent = `${data.public_repos}`
    p2.textContent = `${data.followers}`
    p3.textContent = `${data.following}`
    
    locc.innerHTML = `
    <img src="icons8-location-50.png" alt="" id="arrow">
    <p id="loc">${data.location ? data.location : "No Location Found"}</p>
    `
    
    gitlink.innerHTML = `
    <img src="icons8-link-50.png" alt="" id="arrow">
    <a href="${data.html_url}">Git Hub Link</a>
    `
}


form.addEventListener("submit" , (e) => {
    e.preventDefault()
    const user = form.input.value

    fetch(`https://api.github.com/users/${user}`)
    .then(res => res.json())
    .then(data => {
        console.log(data)
        showuser(data)

    })


})