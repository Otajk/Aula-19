document.addEventListener('DOMContentLoaded', () => {
    const addTaskBtn = document.getElementById('addTaskBtn');
    const taskFormSection = document.querySelector('.task-form-section');
    const taskForm = document.getElementById('taskForm');
    const cancelFormBtn = document.getElementById('cancelFormBtn');
    const taskList = document.getElementById('taskList');
    const filterInput = document.getElementById('filterInput');

    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    let editingTask = null;

    // Função para renderizar as tarefas na tela
    const renderTasks = (filteredTasks = tasks) => {
        taskList.innerHTML = '';
        if (filteredTasks.length === 0) {
            taskList.innerHTML = '<p class="no-tasks">Nenhuma tarefa encontrada.</p>';
            return;
        }

        filteredTasks.forEach(task => {
            const taskCard = document.createElement('div');
            taskCard.className = 'task-card';
            taskCard.dataset.id = task.id;

            const tagsHtml = task.tags.map(tag => `<span class="tag">${tag}</span>`).join('');

            taskCard.innerHTML = `
                <h3>${task.title}</h3>
                <p>${task.description}</p>
                <div class="task-meta">
                    <span>Prazo: ${task.dueDate || 'Não definido'}</span>
                    <div class="task-actions">
                        <button class="edit-btn">Editar</button>
                        <button class="delete-btn">Excluir</button>
                    </div>
                </div>
                <p>Repositórios: ${tagsHtml || 'Nenhum'}</p>
            `;
            taskList.appendChild(taskCard);
        });
    };

    // Função para salvar as tarefas no localStorage
    const saveTasks = () => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    };

    // Adiciona uma nova tarefa ou edita uma existente
    const handleFormSubmit = (event) => {
        event.preventDefault();
        
        const title = document.getElementById('taskTitle').value;
        const description = document.getElementById('taskDescription').value;
        const dueDate = document.getElementById('taskDueDate').value;
        const tags = document.getElementById('taskTags').value.split(',').map(tag => tag.trim()).filter(tag => tag);

        if (editingTask) {
            // Lógica para editar tarefa
            const taskIndex = tasks.findIndex(t => t.id === editingTask.id);
            tasks[taskIndex] = { ...editingTask, title, description, dueDate, tags };
            editingTask = null;
        } else {
            // Lógica para adicionar nova tarefa
            const newTask = {
                id: Date.now(),
                title,
                description,
                dueDate,
                tags,
                createdAt: new Date().toISOString()
            };
            tasks.push(newTask);
        }

        saveTasks();
        renderTasks();
        taskForm.reset();
        taskFormSection.style.display = 'none';
    };

    // Abre o formulário para adicionar ou editar
    const showForm = () => {
        taskFormSection.style.display = 'block';
    };

    const hideForm = () => {
        taskFormSection.style.display = 'none';
        taskForm.reset();
        editingTask = null;
    };

    const handleTaskActions = (event) => {
        const target = event.target;
        const taskCard = target.closest('.task-card');
        if (!taskCard) return;
        const taskId = parseInt(taskCard.dataset.id);

        if (target.classList.contains('delete-btn')) {
            // Lógica para remover tarefa
            if (confirm('Tem certeza que deseja excluir esta tarefa?')) {
                tasks = tasks.filter(task => task.id !== taskId);
                saveTasks();
                renderTasks();
            }
        } else if (target.classList.contains('edit-btn')) {
            // Lógica para editar tarefa (substituir/customizar)
            editingTask = tasks.find(task => task.id === taskId);
            if (editingTask) {
                document.getElementById('taskTitle').value = editingTask.title;
                document.getElementById('taskDescription').value = editingTask.description;
                document.getElementById('taskDueDate').value = editingTask.dueDate;
                document.getElementById('taskTags').value = editingTask.tags.join(', ');
                showForm();
            }
        }
    };

    // Lógica para filtrar tarefas
    const handleFilter = (event) => {
        const searchTerm = event.target.value.toLowerCase();
        const filtered = tasks.filter(task =>
            task.title.toLowerCase().includes(searchTerm) ||
            task.description.toLowerCase().includes(searchTerm) ||
            task.tags.some(tag => tag.toLowerCase().includes(searchTerm))
        );
        renderTasks(filtered);
    };

    // Event Listeners
    addTaskBtn.addEventListener('click', showForm);
    cancelFormBtn.addEventListener('click', hideForm);
    taskForm.addEventListener('submit', handleFormSubmit);
    taskList.addEventListener('click', handleTaskActions);
    filterInput.addEventListener('input', handleFilter);

    // Renderiza as tarefas iniciais ao carregar a página
    renderTasks();
});