const form = document.querySelector("form")
const input = document.getElementById("input")
const main = document.getElementById("main")
const sub = document.getElementById("sub")
const list = document.getElementById("list")

let tasks = JSON.parse(localStorage.getItem("tasks")) || []

function savetasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks))
}

function showtask() {
    list.innerHTML = ""

    let index = 0
    for (let task of tasks) {
        let div = document.createElement("div")
        let p = document.createElement("p")
        let done = document.createElement("button")
        let delate = document.createElement("button")

        p.textContent = task.name
        if (task.completed == true) {
            p.style.textDecoration = "line-through"
        }
        done.textContent = "Done"
        delate.textContent = "Delete"

        let currentIndex = index

        done.addEventListener("click", () => {
            tasks[currentIndex].completed = true
            saveTasks()
            showtask()
        })

        delate.addEventListener("click", () => {
            tasks.splice(currentIndex, 1)
            saveTasks()
            showtask()
        })

        div.append(p, done, delate)
        list.append(div)
        index++
    }
}

function addtask() {
    savetasks()
}

form.addEventListener("submit", (event) => {
    event.preventDefault()

    if (input.value == "") {
        return
    }
    let task = {
        name: input.value,
        completed: false
    }
    tasks.push(task)
    addtask()
    showtask()
    input.value = ""
})
