document.addEventListener('DOMContentLoaded', function() {

    const todoForm = document.getElementById('todo-form');
    const taskInput = document.getElementById('task-input');
    const dateInput = document.getElementById('date-input');
    const todoList = document.getElementById('todo-list');
    const deleteAllButton = document.getElementById('delete-all-button');

    let todos = JSON.parse(localStorage.getItem('todos')) || [];

    function saveTodos() {
        localStorage.setItem('todos', JSON.stringify(todos));
    }

    function renderTodos() {
        todoList.innerHTML = '';

        if (todos.length === 0) {
            todoList.innerHTML = '<li class="no-task-message">No task found</li>';
            return;
        }

        todos.forEach(function(todo, index) {
            const todoItem = document.createElement('li');
            todoItem.classList.add('todo-item');
            if (todo.completed) {
                todoItem.classList.add('completed');
            }
            
            todoItem.innerHTML = `
                <span class="task-text">${todo.task}</span>
                <span>${todo.dueDate || 'No date'}</span>
                <span>${todo.completed ? 'Completed' : 'Pending'}</span>
                <div class="actions">
                    <button class="complete-btn" data-index="${index}">✔</button>
                    <button class="delete-btn" data-index="${index}">✖</button>
                </div>
            `;
            
            todoList.appendChild(todoItem);
        });
    }

    todoForm.addEventListener('submit', function(event) {
        event.preventDefault();

        const taskText = taskInput.value.trim();
        const dueDate = dateInput.value;

        if (taskText === '') {
            alert('Please enter a task.');
            return;
        }
        
        todos.push({
            task: taskText,
            dueDate: dueDate,
            completed: false
        });

        saveTodos();
        renderTodos();
        
        taskInput.value = '';
        dateInput.value = '';
    });

    todoList.addEventListener('click', function(event) {
        const target = event.target;
        const index = target.dataset.index;

        if (target.classList.contains('complete-btn')) {
            todos[index].completed = !todos[index].completed;
            saveTodos();
            renderTodos();
        }
        
        if (target.classList.contains('delete-btn')) {
            todos.splice(index, 1);
            saveTodos();
            renderTodos();
        }
    });

    deleteAllButton.addEventListener('click', function() {
        todos = [];
        saveTodos();
        renderTodos();
    });

    renderTodos();
});