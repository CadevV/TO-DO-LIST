import { useEffect, useState } from "react"
import { getTaskApi } from './services/api.js'
import AddTask from "./components/AddTask";
import BoxTasks from "./components/BoxTasks";

const App = () => {
  const [tasks, setTasks] = useState([]);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    async function getTask() {
      const dados = await getTaskApi();
      console.log(dados);

      setTasks(dados);
    }
    getTask();
  }, []);

  return (
    <>
      <h1 className="text-2xl font-bold text-center">Minhas Tarefas</h1>

      <AddTask feedback={feedback} setFeedback={setFeedback} setTasks={setTasks} />
      <BoxTasks tasks={tasks} setTasks={setTasks} setFeedback={setFeedback} />
    </>
  );
};

export default App;
