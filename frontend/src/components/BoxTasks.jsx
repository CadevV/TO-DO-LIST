import Task from "./Task.jsx"

const BoxTasks = ({tasks, setTasks, setFeedback}) => {
  return (
    <>
      <div className="flex flex-col gap-2 border-2 border-black rounded-lg p-2 w-full justify-center items-center">
        <h2>Minhas Tarefas</h2>
        
        {
          tasks.map((task) => task ? <Task key={task.id} task={task} setTasks={setTasks} setFeedback={setFeedback} /> : null)
        }
      </div>
    </>
  )
}

export default BoxTasks
