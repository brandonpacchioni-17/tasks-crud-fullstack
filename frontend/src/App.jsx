import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const getTasks = async () => {
    const res = await axios.get("http://127.0.0.1:8000/tasks/");
    setTasks(res.data);
  };

  const addTask = async () => {
    if (!title) return;

    const res = await axios.post("http://127.0.0.1:8000/tasks/", {
      title,
    });

    setTasks([...tasks, res.data]);
    setTitle("");
  };

  useEffect(() => {
    getTasks();
  }, []);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Lista de Tareas</h2>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Nueva tarea"
      />
      <button onClick={addTask}>Agregar</button>

      <ul>
        {tasks.map((task) => (
          <li key={task.id}>{task.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;