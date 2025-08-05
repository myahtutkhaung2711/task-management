import { useEffect, useState } from "react";
import axios from "axios";

export default function TaskList() {
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState('');

    useEffect(() => {
        axios.get('http://localhost:5000/api/tasks').then(res => setTasks(res.data));
    }, []);

    const addTask = async () => {
        await axios.post('http://localhost:5000/api/tasks', { title });
        const res = await axios.get('http://localhost:5000/api/tasks');
        setTasks(res.data);
        setTitle('');
    };

    return (
        <div className="container">
            <h2>Task List</h2>

            <input value={title} onChange={(e) => setTitle(e.target.value)} />
            <button onClick={addTask}> Add Task </button>

            <ul>
                {tasks.map(task => <li key={task.id}>{ task.id }</li>)}
            </ul>
        </div>
    );
}