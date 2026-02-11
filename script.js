const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

// Function to add a task
addBtn.addEventListener('click', () => {
    if (taskInput.value.trim() === "") return;

    const li = document.createElement('li');
    li.innerHTML = `
        <span>${taskInput.value}</span>
        <span class="delete-btn">Delete</span>
    `;

    // Click task to mark as completed
    li.addEventListener('click', () => li.classList.toggle('completed'));

    // Click delete to remove
    li.querySelector('.delete-btn').addEventListener('click', (e) => {
        e.stopPropagation(); // Prevents marking as completed when deleting
        li.remove();
    });

    taskList.appendChild(li);
    taskInput.value = ""; // Clear input
});
