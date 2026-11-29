const URL_BASE = "http://localhost:3000";

export const getTaskApi = async () => {
  try {
    const resposta = await fetch(`${URL_BASE}/tasks`);

    if (!resposta.ok) {
      throw new Error("Erro ao buscar tarefas");
    }

    const dados = resposta.json();

    return dados;
  } catch (error) {
    console.log(error)
  }
};

export const postTaskApi = async (task) => {
  try {
    const resposta = await fetch(`${URL_BASE}/tasks`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(task),
    });

    if(!resposta.ok) {
      throw new Error("Erro ao criar a tarefa");
    }

    const dados = resposta.json();

    return dados;
  } catch (error) {
    console.log(error)
  }
};

export const deleteTaskApi = async (id) => {
  try {
    const resposta = await fetch(`${URL_BASE}/tasks/${id}`, {
      method: "DELETE",
    });

    if(!resposta.ok) {
      throw new Error("Erro ao deletar a tarefa");
    }

    const dados = resposta.json();

    return dados;
  } catch (error) {
    console.log(error)
  }
};

export const updateTaskApi = async (id, task) => {
  try {
    const resposta = await fetch(`${URL_BASE}/tasks/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(task),
    });

    if(!resposta.ok) {
      throw new Error("Erro ao atualizar a tarefa");
    }

    const dados = resposta.json();

    return dados;
  } catch (error) {
    console.log(error)
  }
};
