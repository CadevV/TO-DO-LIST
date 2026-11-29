import express, { type Request, type Response} from "express";
import { z } from 'zod';
import 'dotenv/config';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());

type Task = {
    id: number;
    title: string;
    description: string;
    finished?: boolean;
}

const schemaTask = z.object({
    title: z.string().min(1),
    description: z.string().min(1)
})

let tasks : Task[] = []

let id : number = 0;

app.use(express.json());

app.get('/', (req: Request, res: Response) =>{
    res.status(200).json({server: "SERVER ESTA RODANDO"});
})

app.post('/tasks', (req: Request, res: Response) =>{
    const validatedData = schemaTask.safeParse(req.body);

    if (!validatedData.success) {
        return res.status(400).json({ error: validatedData.error.message });
    }
    const { title, description } = validatedData.data;

    id++;
    tasks.push({ id, title, description, finished: false });
    res.status(201).json({ message: "Tarefa criada com sucesso" });
});

app.delete('/tasks/:id', (req: Request, res: Response) =>{
    const taskId = req.params.id;

    const task = tasks.find(el => el.id === Number(taskId));

    if (!task) {
        return res.status(404).json({ error: "Tarefa não encontrada" });
    }
    
    tasks = tasks.filter(el => el.id !== Number(taskId));

    res.status(200).json({ message: "Tarefa deletada com sucesso" });
})

app.get('/tasks', (req: Request, res: Response) =>{
    res.status(200).json(tasks);
})

app.patch('/tasks/:id', (req: Request, res: Response) =>{
    const taskId = req.params.id;

    const task = tasks.find(el => el.id === Number(taskId));

    if(!task) {
        return res.status(404).json({ error: "Tarefa não encontrada" });
    }

    task.finished = !task.finished;
    res.status(200).json({ message: "Tarefa atualizada com sucesso" });
})

app.listen(PORT, ()=>{
    console.log(`Servidor rodando na porta ${PORT}`);
})