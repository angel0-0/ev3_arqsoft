import React from "react";

export default function Sidebar({ open, setOpen, color, setColor }) {
  return (
    <div className={`fixed top-0 right-0 h-full bg-white shadow-lg transform transition-transform duration-300 w-60 ${open ? "translate-x-0" : "translate-x-full"}`}>
      <div className="flex justify-between items-center p-4 border-b">
        <h2 className="font-medium text-lg">Configuración</h2>
        <button onClick={() => setOpen(false)}>✕</button>
      </div>
      <div className="p-4 space-y-4">
        <h3 className="font-medium">Color del gato</h3>
        <div className="flex space-x-3">
          {["beige", "gray", "black", "white"].map(c => (
            <div
              key={c}
              className={`w-8 h-8 rounded-full cursor-pointer border-2 ${color === c ? "border-black" : "border-transparent"}`}
              style={{ background: c === "black" ? "#222" : c === "gray" ? "#C8C8C8" : c === "white" ? "#F8F8F8" : "#FFD4B8" }}
              onClick={() => setColor(c)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
