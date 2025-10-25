
const tasks = document.querySelectorAll('.task');
const columns = document.querySelectorAll('.column');
const plusButtons = document.querySelectorAll('.plus-btn')

tasks.forEach(task => {
    task.addEventListener('dragstart', dragStart);
    task.addEventListener('dragend', dragEnd);

});

columns.forEach(column => {
    column.addEventListener('dragover', dragOver);
    column.addEventListener('dragenter', dragEnter);
    column.addEventListener('dragleave', dragLeave);
    column.addEventListener('drop', drop);

});


let draggedTask = null;

function dragStart() {
    draggedTask = this;
}

function dragEnd() {
    this.classList.remove('invisible');
    draggedTask = null;
}

function dragOver(e) {
    e.preventDefault();
}

function dragEnter(e) {
    e.preventDefault();
    this.classList.add('drag-over');
}

function dragLeave() {
    this.classList.remove('drag-over');
}

function drop() {
    this.classList.remove('drag-over');
    if (draggedTask) {
        this.appendChild(draggedTask);
    }
}




//Add new task function
plusButtons.forEach(button => {
        button.addEventListener('click', () => {
            const column = button.closest('.column');
            const addTaskForm = column.querySelector('.add-task-form');
            addTaskForm.style.display = 'flex';
        });
    });

    
const addButtons = document.querySelectorAll('.add-btn');
addButtons.forEach(button => {
    button.addEventListener('click', () => {
        const column = button.closest('.column');
        const input = column.querySelector('input');
        const taskText = input.value.trim();

        if (taskText !== '') {
            const newTask = document.createElement('div');
            newTask.classList.add('task');
            newTask.setAttribute('draggable', 'true');
            newTask.textContent = taskText;

            newTask.addEventListener('dragstart', (e) => {
                draggedTask = newTask;
                setTimeout(() => {
                    newTask.classList.add('dragging');
                }, 0);
            });
            newTask.addEventListener('dragend', () => {
                draggedTask.classList.remove('dragging');
                draggedTask = null;
        });

        column.insertBefore(newTask,
        column.querySelector('.add-task-form'));
        input.value = '';
    }
    

    });
});
