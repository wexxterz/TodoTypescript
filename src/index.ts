import Todo from "./Todo.js";
const listBlock = document.querySelector<HTMLInputElement>("#list-block")!;
const titleInput = document.querySelector<HTMLInputElement>("#title-input")!;
const dateInput = document.querySelector<HTMLInputElement>("#date-input")!;
const addBtn = document.querySelector<HTMLInputElement>("#add-btn")!;
const form = document.querySelector<HTMLInputElement>("#form")!;

let todos: Todo[] = [];

form.addEventListener("submit", (e) => {
   e.preventDefault();

   let todo = new Todo(titleInput.value, dateInput.valueAsDate!);
   todos.push(todo);

   listBlock.innerHTML = '';

   for (const todo of todos) {
      listBlock.innerHTML += todo.render();
   }

   titleInput.value = '';
   dateInput.value = '';
});