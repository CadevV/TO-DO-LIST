const boxTasks = document.getElementById("boxTasks");
const btnAdd = document.getElementById("btnAddTask")

const getTask = async () => {
  const resposta = await getTaskApi();

  resposta.forEach((element) => {
    const task = {
      title: element.title,
      description: element.description,
    };

    const newTask = document.createElement("div");

    newTask.innerHTML = `
            <h3 class="titleTask"></h3>
            <p class = "descricaoTask"></p>
        `;

    const title = newTask.querySelector(".titleTask");
    const desc = newTask.querySelector(".descricaoTask");

    title.textContent = task.title;
    desc.textContent = task.description;

    boxTasks.appendChild(newTask);
  });
};

getTask();
