import { deleteTaskApi, getTaskApi, updateTaskApi } from "../services/api";

const Task = ({ task, setTasks, setFeedback }) => {
    async function deleteTask() {
        await deleteTaskApi(task.id)
        const dados = await getTaskApi()
        setTasks(dados)

        setFeedback("Tarefa deletada com sucesso")
    }

    async function finishTask() {
        await updateTaskApi(task.id)
        const dados = await getTaskApi()
        
        setTasks(dados)
        setFeedback("Tarefa finalizada com sucesso")
    }

  return (
    <>
      <div className="flex flex-col gap-2 border-2 border-black rounded-lg p-2 w-2/4 justify-center items-center">
        <h3 className={task.finished ? `line-through` : null}>{task.title}</h3>
        <p>{task.description}</p>

        <div className="flex gap-2 ">
          <button onClick={()=> finishTask(task.id)} className="bg-blue-500 rounded-lg p-1">
            Finalizar
          </button>
          <button onClick={()=> deleteTask(task.id)} className="bg-blue-500 rounded-lg p-1">Apagar</button>
        </div>
      </div>
    </>
  );
};

export default Task;
