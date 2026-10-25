const form = document.querySelector("form")
const wdiv = document.getElementById("weather")
const wh1 = document.getElementById("cityh1")
const wather = document.getElementById("wather")
const humtext = document.getElementById("humtext")
const humimg = document.getElementById("humimg")
const errp = document.getElementById("errmassige")

const showweather = (data) => {
    console.log(data)
    errp.textContent = ""
    wh1.textContent = `City Name: ${data.name}`
    const temp = Math.round(data.main.temp - 273.15)
    wather.innerHTML = `
        <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="weather icon"/>
        <h1>${temp}°C</h1>`
    humtext.innerHTML = `
        <h2>Humidity</h2>
        <h3>${data.main.humidity}</h3>

    `
    
}

form.addEventListener("submit", (e) => {
    e.preventDefault()
    const cityname = form.city.value

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityname}&appid=ab11708684ee73240d82815ab8773cb7`)
    .then(response => response.json())
    .then(data => {
        showweather(data)
        wh1.style.display = "block"
        wather.style.display = "flex"
        humtext.style.display = "block"
        humimg.style.display = "block"
    })
    .catch(err => {
        console.log(err);
        errp.textContent = "City not found"
        errp.style.textAlign = "center"
        wh1.style.display = "none"
        wather.style.display = "none"
        humtext.style.display = "none"
        humimg.style.display = "none"
    })
})