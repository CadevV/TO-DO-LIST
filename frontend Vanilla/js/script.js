const boxTasks = document.getElementById("boxTasks");
const btnAdd = document.getElementById("btnAddTask");
const inputTitle = document.getElementById("title");
const inputDesc = document.getElementById("description");
const feedback = document.getElementById("feedback");

const getTask = async () => {
  boxTasks.innerHTML = "";

  const resposta = await getTaskApi();

  resposta.forEach((element) => {
    const task = {
      id: element.id,
      title: element.title,
      description: element.description,
      finished: element.finished,
    };

    const newTask = document.createElement("div");

    newTask.innerHTML = `
            <h3 class="titleTask"></h3>
            <p class = "descricaoTask"></p>

            <button class="btnDelete" data-id="${task.id}">Deletar</button>
            <button class="btnUpdate" data-id="${task.id}">Finalizar</button>
    `;

    if (task.finished) {
      newTask.classList.add("finalizado");
    } else {
      newTask.classList.remove("finalizado");
    }

    const title = newTask.querySelector(".titleTask");
    const desc = newTask.querySelector(".descricaoTask");

    title.textContent = task.title;
    desc.textContent = task.description;

    boxTasks.appendChild(newTask);
  });
};

const deleteTask = async (event) => {
  const btn = event.target.closest(".btnDelete");

  if (!btn) {
    console.log("Botão não encontrado");
    return;
  }

  const id = btn.dataset.id;

  const dados = await deleteTaskApi(id);
  getTask();

  feedback.textContent = `Tarefa ${id} deletada com sucesso!`;
};

const addTask = async () => {
  const valorTitle = inputTitle.value;
  const valorDesc = inputDesc.value;
  feedback.textContent = "";

  if (valorTitle === "" || valorDesc === "") {
    feedback.textContent = "Preencha todos os campos";
    return;
  }

  const task = {
    title: inputTitle.value,
    description: inputDesc.value,
  };

  await postTaskApi(task);

  feedback.textContent = "Tarefa adicionada com sucesso!";

  getTask();
};

const updateTask = async (event) => {
  const btn = event.target.closest(".btnUpdate");

  if (!btn) {
    console.log("Botão não encontrado");
    return;
  }

  const id = btn.dataset.id;

  const dados = await updateTaskApi(id);
  getTask();

  feedback.textContent = `Tarefa ${id} finalizada com sucesso!`;
};

boxTasks.addEventListener("click", (event) => {
  deleteTask(event);
  updateTask(event);
});
btnAdd.addEventListener("click", addTask);

getTask();
