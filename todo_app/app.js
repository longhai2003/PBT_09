const todoForm = document.querySelector("#todoForm");
const todoInput = document.querySelector("#todoInput");
const todoList = document.querySelector("#todoList");
const count = document.querySelector("#count");
const clearCompleted = document.querySelector("#clearCompleted");

let todos = JSON.parse(localStorage.getItem("todos")) || [];
let currentFilter = "all";

renderTodos();

todoForm.addEventListener("submit", function(e){
    e.preventDefault();

    const text = todoInput.value.trim();

    if(text === "") return;

    const todo = {
        id: Date.now(),
        text,
        completed:false
    };

    todos.push(todo);

    saveTodos();
    renderTodos();

    todoInput.value = "";
});

todoList.addEventListener("click", function(e){

    const li = e.target.closest("li");
    if(!li) return;

    const id = Number(li.dataset.id);

    // delete
    if(e.target.classList.contains("delete-btn")){
        todos = todos.filter(todo => todo.id !== id);
    }

    // toggle
    if(e.target.classList.contains("todo-text")){
        todos = todos.map(todo => {
            if(todo.id === id){
                todo.completed = !todo.completed;
            }
            return todo;
        });
    }

    saveTodos();
    renderTodos();
});

todoList.addEventListener("dblclick", function(e){

    if(!e.target.classList.contains("todo-text")) return;

    const li = e.target.closest("li");
    const id = Number(li.dataset.id);

    const input = document.createElement("input");
    input.type = "text";
    input.value = e.target.textContent;

    li.innerHTML = "";
    li.appendChild(input);

    input.focus();

    input.addEventListener("keypress", function(event){

        if(event.key === "Enter"){

            todos = todos.map(todo => {

                if(todo.id === id){
                    todo.text = input.value;
                }

                return todo;
            });

            saveTodos();
            renderTodos();
        }
    });
});

document.querySelectorAll(".filters button").forEach(button => {

    button.addEventListener("click", function(){
        currentFilter = button.dataset.filter;
        renderTodos();
    });

});

clearCompleted.addEventListener("click", function(){

    todos = todos.filter(todo => !todo.completed);

    saveTodos();
    renderTodos();
});

function renderTodos(){

    todoList.innerHTML = "";

    let filteredTodos = todos;

    if(currentFilter === "active"){
        filteredTodos = todos.filter(todo => !todo.completed);
    }

    if(currentFilter === "completed"){
        filteredTodos = todos.filter(todo => todo.completed);
    }

    filteredTodos.forEach(todo => {

        const li = document.createElement("li");

        li.dataset.id = todo.id;

        if(todo.completed){
            li.classList.add("completed");
        }

        const span = document.createElement("span");
        span.textContent = todo.text;
        span.classList.add("todo-text");

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "❌";
        deleteBtn.classList.add("delete-btn");

        li.appendChild(span);
        li.appendChild(deleteBtn);

        todoList.appendChild(li);
    });

    updateCount();
}

function updateCount(){

    const activeTodos = todos.filter(todo => !todo.completed);

    count.textContent = `${activeTodos.length} items left`;
}

function saveTodos(){
    localStorage.setItem("todos", JSON.stringify(todos));
}