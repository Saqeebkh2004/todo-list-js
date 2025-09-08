let todoList = JSON.parse(localStorage.getItem("todoList")) || [];
displayItems();

function saveData() {
    localStorage.setItem("todoList", JSON.stringify(todoList));
}

function addTodo() {
    let inputElement = document.querySelector('#todo-input');
    let dateElement = document.querySelector('#todo-date');

    let todoItem = inputElement.value;
    let todoDate = dateElement.value;

    if (todoItem.trim() === "") return; // prevent empty todos

    todoList.push({ item: todoItem, date: todoDate });
    saveData(); // save after adding

    inputElement.value = '';
    dateElement.value = '';
    displayItems();
}

function displayItems() {
    let containerElement = document.querySelector('.todo-container');
    let newHTML = "";

    for (let i = 0; i < todoList.length; i++) {
        let { item, date } = todoList[i];
        newHTML += `
            <span>${item}</span>
            <span>${date}</span>
            <button class="btn-delete" onclick="deleteItem(${i})">Delete</button>
        `;
    }

    containerElement.innerHTML = newHTML;
}

function deleteItem(index) {
    todoList.splice(index, 1);
    saveData(); // save after deleting
    displayItems();
}