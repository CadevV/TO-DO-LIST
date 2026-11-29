const URL_BASE = "http://localhost:3000";

const getTaskApi = async () => {
  try {
    const resposta = await fetch(`${URL_BASE}/tasks`);

    const dados = resposta.json();

    return dados;
  } catch (error) {
    console.log(error)
  }
};

const postTaskApi = async (task) => {
  try {
    const resposta = await fetch(`${URL_BASE}/tasks`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(task),
    });

    const dados = resposta.json();

    return dados;
  } catch (error) {
    console.log(error)
  }
};

const deleteTaskApi = async (id) => {
  try {
    const resposta = await fetch(`${URL_BASE}/tasks/${id}`, {
      method: "DELETE",
    });
    const dados = resposta.json();

    return dados;
  } catch (error) {
    console.log(error)
  }
};

const updateTaskApi = async (id, task) => {
  try {
    const resposta = await fetch(`${URL_BASE}/tasks/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(task),
    });
    const dados = resposta.json();

    return dados;
  } catch (error) {
    console.log(error)
  }
};
