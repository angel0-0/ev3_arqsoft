import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Cat from "./Cat.jsx";
import Sidebar from "./Sidebar.jsx";

export default function App() {
  const [tasks, setTasks] = useState([
    { text: "Hacer tarea", done: false },
    { text: "Lavar platos", done: true },
    { text: "Leer 10 páginas", done: false }
  ]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [catColor, setCatColor] = useState("beige");
  const [mood, setMood] = useState("neutral");

  useEffect(() => {
    const completed = tasks.filter(t => t.done).length;
    const ratio = completed / tasks.length;
    if (ratio >= 0.7) setMood("happy");
    else if (ratio <= 0.3) setMood("sad");
    else setMood("neutral");
  }, [tasks]);

  const toggleTask = i => {
    const newTasks = [...tasks];
    newTasks[i].done = !newTasks[i].done;
    setTasks(newTasks);
    new Audio("/meow.mp3").play().catch(() => {});
  };

  return (
    <div className="min-h-screen flex flex-col items-center bg-gray-50 text-gray-800">
      <div className="relative w-full flex justify-between items-center p-4">
        <h1 className="text-xl font-bold">Catgenda</h1>
        <button onClick={() => setSidebarOpen(!sidebarOpen)}>⚙️</button>
      </div>

      <Cat mood={mood} color={catColor} />

      <div className="mt-6 w-full max-w-md bg-white shadow-md rounded-lg p-4">
        {tasks.map((t, i) => (
          <motion.div
            key={i}
            whileTap={{ scale: 0.97 }}
            onClick={() => toggleTask(i)}
            className={`flex justify-between items-center p-2 border-b last:border-0 cursor-pointer ${t.done ? "line-through text-gray-400" : ""}`}
          >
            {t.text}
          </motion.div>
        ))}
      </div>

      <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} color={catColor} setColor={setCatColor} />
    </div>
  );
}
