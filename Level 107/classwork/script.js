const div1 = document.getElementById("div1")
const div2 = document.getElementById("div2")
const div3 = document.getElementById("div3")
const form = document.querySelector("form")

const showuser = (data) => {
    console.log(data)

    div1.innerHTML = `
    <img src="${data.items[0].avatar_url}">
    <h2>${data.items[0].login}</h2>
    <p>${data.items[0].starred_url}</p>
    `
    div2.innerHTML = `
    <p>${data.items[0].repos_url}</p>
    <p>${data.items[0].followers_url}</p>
    <p>${data.items[0].following_url}</p>
    `
    div3.innerHTML = `
    <p>${data.items[0].subscriptions_url}</p>
    <p>${data.items[0].url}</p>
    `
}


form.addEventListener("submit" , (e) => {
    e.preventDefault()
    const user = form.input.value

    fetch(`https://api.github.com/search/users?q=${user}`)
    .then(res => res.json())
    .then(data => {
        console.log(data)
        showuser(data)

    });


})














