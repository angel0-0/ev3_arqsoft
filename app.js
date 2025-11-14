/* ============================================================
                      VARIABLES GLOBALES
============================================================ */

const tasksList = document.getElementById("tasksList");
const progressBar = document.getElementById("progressBar");
const noTasks = document.getElementById("noTasks");

// Botones y pantallas
const addTaskBtn = document.getElementById("addTaskBtn");
const settingsBtn = document.getElementById("settingsBtn");

const modal = document.getElementById("addTaskModal");
const modalCancel = document.getElementById("cancelTask");
const modalSave = document.getElementById("saveTask");

// Inputs de modal
const inputTitle = document.getElementById("taskTitle");
const inputCategory = document.getElementById("taskCategory");

// Panel configuración
const settingsPanel = document.getElementById("settingsPanel");
const closeSettings = document.getElementById("closeSettings");

// Cambiar estilo del gato
const catMascot = document.getElementById("catMascot");

// Estado
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let selectedCat = localStorage.getItem("cat-style") || "cat1";

/* ============================================================
                      INICIALIZACIÓN
============================================================ */

window.onload = () => {
    renderTasks();
    updateProgress();
    updateCat();
};

/* ============================================================
                   GESTIÓN DE TAREAS
============================================================ */

function renderTasks() {
    tasksList.innerHTML = "";

    if (tasks.length === 0) {
        noTasks.classList.remove("hidden");
        return;
    }

    noTasks.classList.add("hidden");

    tasks.forEach((task, index) => {
        const card = document.createElement("div");
        card.className = "task-card";
        if (task.completed) card.classList.add("completed");

        card.innerHTML = `
            <div>
                <p class="task-title">${task.title}</p>
                <p class="task-category">${task.category}</p>
            </div>
            <button class="check-btn" onclick="toggleTask(${index})">✔</button>
        `;

        tasksList.appendChild(card);
    });
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
    updateProgress();
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
    const title = inputTitle.value.trim();
    const category = inputCategory.value.trim();

    if (title === "") return;

    const newTask = {
        title,
        category,
        completed: false
    };

    tasks.push(newTask);
    saveTasks();
    renderTasks();
    updateProgress();
}

/* ============================================================
                        PROGRESO
============================================================ */

function updateProgress() {
    if (tasks.length === 0) {
        progressBar.style.width = "0%";
        return;
    }

    const done = tasks.filter(t => t.completed).length;
    const percentage = (done / tasks.length) * 100;

    progressBar.style.width = percentage + "%";

    // Mascota cambia de estado
    updateCatMood(percentage);
}

/* ============================================================
                     ESTADOS DEL GATO
============================================================ */

function updateCat() {
    catMascot.src = `./img/${selectedCat}.png`;
}

function updateCatMood(progress) {
    if (progress === 0) {
        catMascot.style.opacity = "0.9";
    } else if (progress < 50) {
        catMascot.style.opacity = "1";
    } else if (progress < 100) {
        catMascot.style.opacity = "1";
        catMascot.style.transform = "scale(1.05)";
    } else {
        catMascot.style.transform = "scale(1.12)";
    }
}

/* ============================================================
                       MODAL (AÑADIR)
============================================================ */

addTaskBtn.onclick = () => {
    modal.classList.remove("hidden");
};

modalCancel.onclick = () => {
    modal.classList.add("hidden");
};

modalSave.onclick = () => {
    addTask();
    modal.classList.add("hidden");
    inputTitle.value = "";
    inputCategory.value = "";
};

/* ============================================================
                    PANEL DE CONFIGURACIÓN
============================================================ */

settingsBtn.onclick = () => {
    settingsPanel.classList.remove("hidden");
};

closeSettings.onclick = () => {
    settingsPanel.classList.add("hidden");
};

/* ============================================================
                    CAMBIAR ESTILO DEL GATO
============================================================ */

document.querySelectorAll("[data-cat]").forEach(btn => {
    btn.onclick = () => {
        selectedCat = btn.dataset.cat;
        localStorage.setItem("cat-style", selectedCat);
        updateCat();

        // marcar activo
        document.querySelectorAll("[data-cat]").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
    };
});

