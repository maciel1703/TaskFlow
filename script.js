const taskForm = document.getElementById("task-form");
const taskName = document.getElementById("name");
const taskPriority = document.getElementById("task-priority");
const taskList = document.getElementById("task-list");

const totalCount = document.getElementById("total-count");
const pendingCount = document.getElementById("pending-count");
const completedCount = document.getElementById("completed-count");

const themeToggle = document.getElementById("theme-toggle");
const themeIcon = themeToggle.querySelector("i");

let tarefas = [];

const dadosSalvos = localStorage.getItem("tarefas");

if (dadosSalvos) {
    tarefas = JSON.parse(dadosSalvos);
}

function atualizarContadores() {
    const total = tarefas.length;

    const concluidas = tarefas.filter(function (tarefa) {
        return tarefa.concluida === true;
    }).length;

    const pendentes = total - concluidas;

    totalCount.textContent = total;
    pendingCount.textContent = pendentes;
    completedCount.textContent = concluidas;
}

function renderizarTarefas() {
    taskList.innerHTML = "";

    tarefas.forEach(function (tarefa) {

        const newTask = document.createElement("div");
        newTask.classList.add("task-card");
        newTask.dataset.priority = tarefa.prioridade;

        if (tarefa.concluida) {
            newTask.classList.add("done");
        }

        const title = document.createElement("h3");
        title.textContent = tarefa.nome;

        const priority = document.createElement("span");
        priority.classList.add("priority-tag");
        priority.textContent = `Prioridade: ${tarefa.prioridade}`;

        const actions = document.createElement("div");
        actions.classList.add("task-actions");

        const buttonComplete = document.createElement("button");
        buttonComplete.textContent = tarefa.concluida ? "Reabrir" : "Concluir";
        buttonComplete.classList.add("task-button");

        const buttonDelete = document.createElement("button");
        buttonDelete.textContent = "Excluir";
        buttonDelete.classList.add("task-button", "task-button-delete");

        const buttonEdit = document.createElement("button");
buttonEdit.classList.add("task-button-edit");

const editIcon = document.createElement("i");
editIcon.classList.add("ti", "ti-pencil");

buttonEdit.appendChild(editIcon);

buttonEdit.addEventListener("click", function () {
    const novoNome = prompt("Editar tarefa:", tarefa.nome);

    if (novoNome !== null && novoNome.trim() !== "") {
        tarefa.nome = novoNome.trim();

        localStorage.setItem("tarefas", JSON.stringify(tarefas));

        renderizarTarefas();
    }
});

        buttonComplete.addEventListener("click", function () {

            tarefa.concluida = !tarefa.concluida;

            localStorage.setItem("tarefas", JSON.stringify(tarefas));

            renderizarTarefas();
            atualizarContadores();
        });

        buttonDelete.addEventListener("click", function () {

            const confirmar = confirm("Tem certeza que deseja excluir esta tarefa?");

            if (!confirmar) {
                return;
            }

            const index = tarefas.indexOf(tarefa);

            if (index > -1) {
                tarefas.splice(index, 1);
            }

            localStorage.setItem("tarefas", JSON.stringify(tarefas));

            renderizarTarefas();
            atualizarContadores();
        });

        actions.appendChild(buttonComplete);
        actions.appendChild(buttonEdit);
        actions.appendChild(buttonDelete);

        newTask.appendChild(title);
        newTask.appendChild(priority);
        newTask.appendChild(actions);

        taskList.appendChild(newTask);
    });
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


function adicionarTarefa() {

    const novaTarefa = {
        nome: taskName.value,
        prioridade: taskPriority.value,
        concluida: false
    };

    tarefas.push(novaTarefa);

    localStorage.setItem("tarefas", JSON.stringify(tarefas));

    renderizarTarefas();
    atualizarContadores();

    taskName.value = "";
    taskPriority.value = "media";
    taskName.focus();
}

taskForm.addEventListener("submit", function (event) {

    event.preventDefault();

    adicionarTarefa();
});

const temaSalvo = localStorage.getItem("tema");

if (temaSalvo === "dark") {

    document.body.classList.add("dark-theme");

    themeIcon.classList.remove("ti-moon");
    themeIcon.classList.add("ti-sun");
}

themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("dark-theme");

    const estaEscuro = document.body.classList.contains("dark-theme");

    if (estaEscuro) {

        themeIcon.classList.remove("ti-moon");
        themeIcon.classList.add("ti-sun");

        localStorage.setItem("tema", "dark");

    } else {

        themeIcon.classList.remove("ti-sun");
        themeIcon.classList.add("ti-moon");

        localStorage.setItem("tema", "light");
    }
});

renderizarTarefas();
atualizarContadores();
 
