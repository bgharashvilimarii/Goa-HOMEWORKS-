const div = document.getElementById("movies");
div.innerHTML = "<p>My favourite movie is interstellar</p>"

let Movie1 = document.querySelector(".movie");
Movie1.textContent = "Interstellar";


let pars = document.getElementsByTagName("p");
console.log(pars.length);


let moviesarr = document.getElementsByClassName("movie");
for (let i = 0; i < moviesarr.length; i++) {
    moviesarr[i].textContent = "This is a movie";
}