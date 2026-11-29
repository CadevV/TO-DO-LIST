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
