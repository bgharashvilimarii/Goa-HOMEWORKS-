let container = document.getElementById("container");
let selected;
function add() {
    let card = document.createElement("div");
    card.id = "card1";
    card.className = "card1";
    card.textContent = "firstcard";
    container.appendChild(card)
        card.onclick = function() {
        selected = card;
    };
}
function change() {
    selected.style.backgroundColor = "pink";
}

function del() {
    selected.parentElement;
    selected.remove();
}