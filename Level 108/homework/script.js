
let questions = [
    {
        id: 1,
        question: "What is HTML?",
        answers: ["Language", "Database", "Browser", "Server"],
        correct: 0
    },
    {
        id: 2,
        question: "What is CSS?",
        answers: ["Programming", "Styling", "Database", "Browser"],
        correct: 1
    },
    {
        id: 3,
        question: "Which method adds an element?",
        answers: ["pop()", "push()", "shift()", "map()"],
        correct: 1
    },
    {
        id: 4,
        question: "What is JavaScript?",
        answers: ["Language", "Browser", "Database", "HTML"],
        correct: 0
    },
    {
        id: 5,
        question: "Which keyword creates a variable?",
        answers: ["if", "return", "let", "for"],
        correct: 2
    },
    {
        id: 6,
        question: "Which method selects an ID?",
        answers: ["getElementById()", "push()", "map()", "filter()"],
        correct: 0
    },
    {
        id: 7,
        question: "What does JSON.stringify() do?",
        answers: ["Deletes", "Converts to string", "Creates HTML", "Refreshes"],
        correct: 1
    },
    {
        id: 8,
        question: "Which method gets Local Storage data?",
        answers: ["setItem()", "clear()", "getItem()", "removeItem()"],
        correct: 2
    },
    {
        id: 9,
        question: "What does === check?",
        answers: ["Only value", "Only type", "Value and type", "Nothing"],
        correct: 2
    },
    {
        id: 10,
        question: "Which method creates a delay?",
        answers: ["setTimeout()", "push()", "map()", "forEach()"],
        correct: 0
    }
];


let score = Number(localStorage.getItem("score")) || 0;

let answered = JSON.parse(localStorage.getItem("answered")) || [];

let history = JSON.parse(localStorage.getItem("history")) || [];

let current = 0;


let question = document.getElementById("question");
let answers = document.getElementById("answers");
let scoreText = document.getElementById("score");
let result = document.getElementById("result");


function showQuestion() {

    current = 0;

    while (current < questions.length && answered.includes(questions[current].id)) {
        current++;
    }

    if (current === questions.length) {
        finishGame();
        return;
    }

    question.textContent = questions[current].question;

    answers.innerHTML = "";

    result.textContent = "";

    for (let i = 0; i < questions[current].answers.length; i++) {

        let btn = document.createElement("button");

        btn.textContent = questions[current].answers[i];

        btn.onclick = function() {
            checkAnswer(i);
        };

        answers.appendChild(btn);

    }

    scoreText.textContent = "Score: " + score;

}


function checkAnswer(index) {

    let buttons = answers.querySelectorAll("button");

    for (let i = 0; i < buttons.length; i++) {
        buttons[i].disabled = true;
    }

    if (index === questions[current].correct) {

        score++;

        result.textContent = "Correct!";

    } else {

        result.textContent = "Wrong!";

    }

    answered.push(questions[current].id);

    localStorage.setItem("score", score);

    localStorage.setItem("answered", JSON.stringify(answered));

    scoreText.textContent = "Score: " + score;

}


document.getElementById("next").onclick = function() {
    showQuestion();
};


function finishGame() {

    question.textContent = "Game Finished!";

    answers.innerHTML = "";

    result.textContent = "Your score: " + score + "/10";

    if (localStorage.getItem("finished") !== "true") {

        history.push({
            score: score,
            date: new Date().toLocaleString()
        });

        history = history.slice(-5);

        localStorage.setItem("history", JSON.stringify(history));

        localStorage.setItem("finished", "true");

    }

    showHistory();

    showStatistics();

}


document.getElementById("restart").onclick = function() {

    score = 0;

    answered = [];

    localStorage.setItem("score", 0);

    localStorage.setItem("answered", JSON.stringify(answered));

    localStorage.setItem("finished", "false");

    showQuestion();

};


function showHistory() {

    let div = document.getElementById("history");

    div.innerHTML = "";

    for (let i = 0; i < history.length; i++) {

        let p = document.createElement("p");

        p.textContent = history[i].score + "/10 - " + history[i].date;

        div.appendChild(p);

    }

}


function showStatistics() {

    let total = 0;

    let best = 0;

    for (let i = 0; i < history.length; i++) {

        total += history[i].score;

        if (history[i].score > best) {
            best = history[i].score;
        }

    }

    let average = 0;

    if (history.length > 0) {
        average = (total / history.length).toFixed(1);
    }

    document.getElementById("games").textContent =
        "Games: " + history.length;

    document.getElementById("average").textContent =
        "Average: " + average;

    document.getElementById("best").textContent =
        "Best: " + best;

    document.getElementById("total").textContent =
        "Total correct: " + total;

}


document.getElementById("clear").onclick = function() {

    history = [];

    localStorage.setItem("history", JSON.stringify(history));

    showHistory();

    showStatistics();

};


if (localStorage.getItem("finished") === "true") {

    finishGame();

} else {

    showQuestion();

}

showHistory();

showStatistics();


