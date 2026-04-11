class Todo {
  constructor(data, selector) {
    this._name = data.name;
    this._completed = data.completed || false;
    this._date = data.date;
    this._id = data.id;

    this._templateElement = document.querySelector(selector);
  }

  _handleDelete() {
    this._todoElement.remove();
    this._todoElement = null;
  }

  _handleCheckboxChange(checkbox) {
    this._completed = checkbox.checked;
  }

  _setEventListeners() {
    this._deleteBtn.addEventListener("click", () => {
      this._handleDelete();
    });

    this._checkbox.addEventListener("change", () => {
      this._handleCheckboxChange(this._checkbox);
    });
  }

  getView() {
    this._todoElement = this._templateElement.content
      .querySelector(".todo")
      .cloneNode(true);

    this._nameEl = this._todoElement.querySelector(".todo__name");
    this._checkbox = this._todoElement.querySelector(".todo__completed");
    this._label = this._todoElement.querySelector(".todo__label");
    this._dateEl = this._todoElement.querySelector(".todo__date");
    this._deleteBtn = this._todoElement.querySelector(".todo__delete-btn");

    // Set values
    this._nameEl.textContent = this._name;
    this._checkbox.checked = this._completed;

    // Set id / for attributes
    const checkboxId = this._id ? `todo-${this._id}` : `todo-${Date.now()}`;
    this._checkbox.id = checkboxId;
    this._label.setAttribute("for", checkboxId);

    // Display date if valid
    const dueDate = new Date(this._date);
    if (!isNaN(dueDate)) {
      this._dateEl.textContent = `Due: ${dueDate.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })}`;
    } else {
      this._dateEl.textContent = "";
    }

    this._setEventListeners();

    return this._todoElement;
  }
}

export default Todo;
