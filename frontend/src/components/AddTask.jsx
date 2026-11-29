import { useRef } from "react"
import { getTaskApi, postTaskApi } from "../services/api"

const AddTask = ({ feedback, setFeedback, setTasks }) => {
  const title = useRef(null)
  const description = useRef(null)

  async function addTask() {
    const task = {
      title: title.current.value,
      description: description.current.value,
    }

    if(!title.current.value || !description.current.value) {
      setFeedback("Preencha todos os campos")
      return
    }

     await postTaskApi(task)

    const dados = await getTaskApi()

    setTasks(dados)

    setFeedback("Tarefa adicionada com sucesso")
  }

  return (
    <>
     <div className="flex flex-col gap-2 w-full justify-center items-center rounded-lg p-2">
        <h2>Adicionar Tarefa</h2>

        <input type="text" ref={title} placeholder="Digite a tarefa" />
        <input type="text" ref={description} placeholder="Digite a descrição" />
        <button onClick={addTask}>Adicionar</button>

        <h2>{feedback}</h2>
     </div> 
    </>
  )
}

export default AddTask
