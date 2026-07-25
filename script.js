// Estado da aplicação
let tasks = [
  { id: 1, title: "Estudar manipulação do DOM", priority: "alta", done: false, created: "Criada hoje" },
  { id: 2, title: "Criar estrutura de pastas do projeto", priority: "media", done: false, created: "Criada ontem" },
  { id: 3, title: "Configurar o VS Code", priority: "baixa", done: true, created: "Concluída" },
];

let currentFilter = "todas";

// Elementos
const taskInput = document.getElementById("taskInput");
const priorityInput = document.getElementById("priorityInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const emptyState = document.getElementById("emptyState");
const tabs = document.querySelectorAll(".tab");

const statTotal = document.getElementById("statTotal");
const statPending = document.getElementById("statPending");
const statDone = document.getElementById("statDone");
const progressFill = document.getElementById("progressFill");
const progressLabel = document.getElementById("progressLabel");

const PRIORITY_LABELS = {
  alta: "Alta",
  media: "Média",
  baixa: "Baixa",
};

// Adicionar tarefa
addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addTask();
});

function addTask() {
  const title = taskInput.value.trim();
  if (!title) return;

  tasks.unshift({
    id: Date.now(),
    title,
    priority: priorityInput.value,
    done: false,
    created: "Criada agora",
  });

  taskInput.value = "";
  render();
}

// Filtros
tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    currentFilter = tab.dataset.filter;
    render();
  });
});

// Alternar concluído
function toggleTask(id) {
  tasks = tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
  render();
}

// Excluir tarefa
function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  render();
}

// Editar tarefa
function editTask(id) {
  const task = tasks.find((t) => t.id === id);
  const newTitle = prompt("Editar tarefa:", task.title);
  if (newTitle !== null && newTitle.trim() !== "") {
    task.title = newTitle.trim();
    render();
  }
}

// Renderizar lista
function render() {
  const visible = tasks.filter((t) => {
    if (currentFilter === "pendentes") return !t.done;
    if (currentFilter === "concluidas") return t.done;
    return true;
  });

  taskList.innerHTML = "";
  emptyState.style.display = visible.length === 0 ? "block" : "none";

  visible.forEach((task) => {
    const card = document.createElement("div");
    card.className = "task-card" + (task.done ? " done" : "");

    card.innerHTML = `
      <button class="task-checkbox ${task.done ? "checked" : ""}" data-id="${task.id}" data-action="toggle">
        ${task.done ? "✓" : ""}
      </button>
      <div class="task-info">
        <div class="task-title ${task.done ? "done" : ""}">${escapeHtml(task.title)}</div>
        <div class="task-date">${task.created}</div>
      </div>
      <span class="priority-badge priority-${task.priority}">
        <span class="dot"></span>${PRIORITY_LABELS[task.priority]}
      </span>
      <div class="task-actions">
        ${!task.done ? `<button class="icon-btn" data-id="${task.id}" data-action="edit">✎</button>` : ""}
        <button class="icon-btn delete" data-id="${task.id}" data-action="delete">🗑</button>
      </div>
    `;

    taskList.appendChild(card);
  });

  // Liga os eventos dos botões criados dinamicamente
  taskList.querySelectorAll("[data-action]").forEach((btn) => {
    const id = Number(btn.dataset.id);
    const action = btn.dataset.action;
    btn.addEventListener("click", () => {
      if (action === "toggle") toggleTask(id);
      if (action === "delete") deleteTask(id);
      if (action === "edit") editTask(id);
    });
  });

  updateStats();
}

// Atualizar estatísticas
function updateStats() {
  const total = tasks.length;
  const done = tasks.filter((t) => t.done).length;
  const pending = total - done;
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);

  statTotal.textContent = total;
  statPending.textContent = pending;
  statDone.textContent = done;
  progressFill.style.width = pct + "%";
  progressLabel.textContent = `${pct}% do fluxo concluído`;
}

// Evita problemas com HTML na hora de exibir o texto da tarefa
function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

// Primeira renderização
render();
