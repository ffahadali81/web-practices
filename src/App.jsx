/* export default function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900">
      <h1 className="text-4xl font-bold text-sky-400">
        Tailwind is working!
      </h1>
    </div>
  )
} */

  function StudentCard({ name, age, course }) {
  return (
    <div className="border rounded p-4 w-65 text-center bg-slate-800">
      <h2 className="text-xl font-bold">{name}</h2>
      <p>Age: {age}</p>
      <p>Course: {course}</p>
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-900 text-white space-y-4">
      <StudentCard name="Ali" age={20} course="React" mb={4}  />
      <StudentCard name="Fahad" age={23} course="JavaScript" mb={4} />
      <StudentCard name="Sara" age={22} course="Node.js" mb={4} />
    </div>
  );
}
/*
import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);
  const button = "px-4 py-2 rounded text-white";

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-4xl font-bold">{count}</h1>
      <div className="flex gap-2">
        <button className={`${button} bg-red-500`} onClick={() => setCount(count - 1)}>-</button>
        <button className={`${button} bg-gray-500`} onClick={() => setCount(0)}>Reset</button>
        <button className={`${button} bg-green-500`} onClick={() => setCount(count + 1)}>+</button>
      </div>
    </div>
  );
}
  */

/*
import { useState } from "react";

export default function App() {
  const [text, setText] = useState("");
  const [tasks, setTasks] = useState([]);

  function addTask() {
    if (text.trim() === "") return;
    setTasks([...tasks, text]);
    setText("");
  }

  return (
    <div className="max-w-sm mx-auto p-6">
      <div className="flex gap-2">
        <input
          className="border rounded px-2 py-1 flex-1"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button className="bg-blue-600 text-white px-4 rounded" onClick={addTask}>Add</button>
      </div>
      <ul className="mt-4 space-y-2">
        {tasks.map((task, i) => (
          <li key={i} className="bg-gray-100 p-2 rounded">{task}</li>
        ))}
      </ul>
    </div>
  );
}
  */