document.addEventListener('DOMContentLoaded', function() {

    const todoForm = document.getElementById('todo-form');
    const taskInput = document.getElementById('task-input');
    const dateInput = document.getElementById('date-input');
    const todoList = document.getElementById('todo-list');
    const deleteAllButton = document.getElementById('delete-all-button');
    
    const filterAllBtn = document.getElementById('filter-all-btn');
    const filterPendingBtn = document.getElementById('filter-pending-btn');
    const filterCompletedBtn = document.getElementById('filter-completed-btn');

    let todos = JSON.parse(localStorage.getItem('todos')) || [];
    let currentFilter = 'all';

    function saveTodos() {
        localStorage.setItem('todos', JSON.stringify(todos));
    }

    function updateActiveButton() {
        filterAllBtn.classList.remove('active');
        filterPendingBtn.classList.remove('active');
        filterCompletedBtn.classList.remove('active');

        if (currentFilter === 'all') {
            filterAllBtn.classList.add('active');
        } else if (currentFilter === 'pending') {
            filterPendingBtn.classList.add('active');
        } else if (currentFilter === 'completed') {
            filterCompletedBtn.classList.add('active');
        }
    }

    function renderTodos() {
        todoList.innerHTML = '';

        const filteredTodos = todos.filter(function(todo) {
            if (currentFilter === 'completed') {
                return todo.completed;
            }
            if (currentFilter === 'pending') {
                return !todo.completed;
            }
            return true;
        });

        if (filteredTodos.length === 0) {
            todoList.innerHTML = '<li class="no-task-message">No task found</li>';
            return;
        }

        filteredTodos.forEach(function(todo) {
            const originalIndex = todos.findIndex(t => t === todo);

            const todoItem = document.createElement('li');
            todoItem.classList.add('todo-item');
            if (todo.completed) {
                todoItem.classList.add('completed');
            }
            
            todoItem.innerHTML = `
                <span class="text-task">${todo.task}</span>
                <span>${todo.dueDate || 'No date'}</span>
                <span>${todo.completed ? 'Completed' : 'Pending'}</span>
                <div class="actions">
                    <button class="complete-btn" data-index="${originalIndex}">✔</button>
                    <button class="delete-btn" data-index="${originalIndex}">✖</button>
                </div>
            `;
            
            todoList.appendChild(todoItem);
        });
    }

    filterAllBtn.addEventListener('click', function() {
        currentFilter = 'all';
        updateActiveButton();
        renderTodos();
    });

    filterPendingBtn.addEventListener('click', function() {
        currentFilter = 'pending';
        updateActiveButton();
        renderTodos();
    });

    filterCompletedBtn.addEventListener('click', function() {
        currentFilter = 'completed';
        updateActiveButton();
        renderTodos();
    });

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

    updateActiveButton();
    renderTodos();
});