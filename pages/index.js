import { v4 as uuidv4 } from "https://jspm.dev/uuid";
import { initialTodos, validationConfig } from "../utils/constants.js";

import Todo from "../components/Todo.js";
import FormValidator from "../components/FormValidator.js";
import Section from "../components/Section.js";
import PopupWithForm from "../components/PopupWithForm.js";
import TodoCounter from "../components/TodoCounter.js";

/* -------------------- DOM -------------------- */
const addTodoButton = document.querySelector(".button_action_add");
const addTodoForm = document.forms["add-todo-form"];

/* -------------------- COUNTER -------------------- */
const todoCounter = new TodoCounter(initialTodos, ".counter__text");

/* -------------------- RENDER HELPERS -------------------- */
const generateTodo = (data) => {
  const todo = new Todo(data, "#todo-template", todoCounter);
  return todo.getView();
};

const renderTodo = (item) => {
  const todoElement = generateTodo(item);
  todoSection.addItem(todoElement);
};

/* -------------------- SECTION -------------------- */
const todoSection = new Section({
  items: initialTodos,
  renderer: (item) => {
    renderTodo(item);
  },
  containerSelector: ".todos__list",
});

todoSection.renderItems();

/* -------------------- POPUP -------------------- */
const addTodoPopup = new PopupWithForm({
  popupSelector: "#add-todo-popup",
  handleFormSubmit: (inputValues) => {
    const date = new Date(inputValues.date);
    date.setMinutes(date.getMinutes() + date.getTimezoneOffset());

    const todoData = {
      id: uuidv4(),
      name: inputValues.name,
      date,
      completed: false,
    };

    renderTodo(todoData);
    todoCounter.updateTotal(true);

    newTodoValidator.resetValidation();
    addTodoPopup.close();
  },
});

addTodoPopup.setEventListeners();

/* -------------------- EVENTS -------------------- */
addTodoButton.addEventListener("click", () => {
  addTodoPopup.open();
});

/* -------------------- VALIDATION -------------------- */
const newTodoValidator = new FormValidator(validationConfig, addTodoForm);
newTodoValidator.enableValidation();
