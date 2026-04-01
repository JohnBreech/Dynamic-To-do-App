const inputTask = document.getElementById("inputTask")
const addTasks = document.getElementById("addTask")
const taskscontainer = document.getElementById("tasks")
const all = document.getElementById("all")
const active = document.getElementById("active")
const completed = document.getElementById("completed")
const itemsLeft = document.getElementById("itemsLeft")
const clear = document.getElementById("clear")
let tasks = []
let currentFilter = 'all'

function renderTasks() {
    taskscontainer.innerHTML = ''

    let filteredTasks = tasks

    tasks.forEach((task, index) => {
        if (
            currentFilter === 'active' && task.completed ||
            currentFilter === 'completed' && !task.completed
        ) return

        const newTask = document.createElement("div")
        newTask.className = "flex justify-between pl-5 pt-2 pb-2 pr-5"
        newTask.innerHTML = `
        <div class="flex gap-2">
            <input type="checkbox" class="peer appearance-none w-4 h-4 border-2 rounded-sm border-gray-300 mt-1 shrink-0
        checked:bg-purple-700 checked:border-0">
            <h1 class="peer-checked:line-through peer-checked:text-gray-400 truncate">${task.description}</h1>
        </div>
            <button class="text-purple-700 text-xl cursor-pointer deletetask"><i class="bi bi-trash-fill"></i></button>
        `

        const checkBox = newTask.querySelector('input[type="checkbox"]')
        checkBox.checked = task.completed
        checkBox.addEventListener('change', () => {
            task.completed = checkBox.checked  
            renderTasks()                     
        })

        const deleteBtn = newTask.querySelector('.deletetask')
        deleteBtn.addEventListener('click', () => {
            tasks.splice(index, 1)
            renderTasks()
        })

        inputTask.value = ''
        taskscontainer.appendChild(newTask)
    })
    const activeTask = tasks.filter(task => !task.completed).length
    itemsLeft.textContent = `Items Left: ${activeTask}`
}

function addTask() {
    const taskText = inputTask.value.trim()
    if (inputTask.value.length === 0 || !taskText) return

    tasks.push({ description: taskText, completed: false })
    inputTask.value = ''
    inputTask.focus()
    renderTasks()
}

function clearTask() {
    tasks = tasks.filter(task => !task.completed)
    renderTasks()
}

addTasks.addEventListener('click', addTask)
inputTask.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {addTask()}
})
clear.addEventListener('click', clearTask)
all.addEventListener('click', () => {
    currentFilter = 'all'
    renderTasks()
})
active.addEventListener('click', () => {
    currentFilter = 'active'
    renderTasks()
})
completed.addEventListener('click', () => {
    currentFilter = 'completed'
    renderTasks()
})

renderTasks()