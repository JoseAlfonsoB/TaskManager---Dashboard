import React, { useState, useEffect } from 'react';
import { TaskForm } from './components/ui/TaskForm';
import { TaskItem } from './components/ui/TaskItem';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('local_crud_tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [taskToEdit, setTaskToEdit] = useState(null);

  useEffect(() => {
    localStorage.setItem('local_crud_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const handleFormSubmit = (formData) => {
    if (taskToEdit) {
      setTasks(tasks.map(t => t.id === taskToEdit.id ? { ...t, ...formData } : t));
      setTaskToEdit(null);
    } else {
      const newTask = {
        ...formData,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString()
      };
      setTasks([newTask, ...tasks]);
    }
  };

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
    if (taskToEdit?.id === id) setTaskToEdit(null);
  };

  const sectionVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    // CAMBIO ESTÉTICO: Fondo sutil usando Alabaster Grey (#d9d9d9) y Yale Blue suave de fondo
    <div className="min-h-screen bg-[#d9d9d9]/40 py-10 px-4 sm:px-6 lg:px-8 text-[#353535]">
      <div className="max-w-7xl mx-auto">
        <motion.header 
          className="mb-12 text-center md:text-left"
          initial="hidden"
          animate="visible"
          variants={sectionVariants}
        >
          {/* CAMBIO ESTÉTICO: Título usando el gradiente solicitado (Yale Blue a Stormy Teal) */}
          <h1 className="text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-[#284b63] to-[#3c6e71]">
            TaskManager Dashboard
          </h1>
          <p className="mt-3 text-lg text-[#353535]/80 max-w-3xl font-medium">
            Un CRUD moderno y elegante para gestionar las tareas de tu equipo, personalizado con tu paleta corporativa.
          </p>
        </motion.header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <motion.div 
            className="lg:col-span-1"
            initial="hidden"
            animate="visible"
            variants={sectionVariants}
            transition={{ delay: 0.2 }}
          >
            <TaskForm
              onSubmit={handleFormSubmit}
              taskToEdit={taskToEdit}
              onCancelEdit={() => setTaskToEdit(null)}
            />
          </motion.div>

          <motion.div 
            className="lg:col-span-2 space-y-6"
            initial="hidden"
            animate="visible"
            variants={sectionVariants}
            transition={{ delay: 0.4 }}
          >
            {/* CAMBIO ESTÉTICO: Cabecera con bordes Yale Blue sutiles */}
            <div className="bg-white p-5 rounded-2xl shadow-md border border-[#284b63]/10 flex justify-between items-center">
              <h2 className="font-bold text-[#353535] text-xl">Listado de Tareas</h2>
              <motion.span 
                // CAMBIO ESTÉTICO: Badge con color Stormy Teal (#3c6e71)
                className="bg-[#3c6e71] text-white text-sm font-bold px-4 py-1.5 rounded-full shadow-md"
                key={tasks.length}
                initial={{ scale: 1.2, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 15 }}
              >
                Total: {tasks.length}
              </motion.span>
            </div>

            <div className="space-y-4">
              <AnimatePresence>
                {tasks.length === 0 ? (
                  <motion.div 
                    className="text-center py-16 bg-white rounded-2xl border-2 border-dashed border-[#3c6e71]/30 text-[#353535]/60"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <p className="text-xl font-semibold">🚀 No hay tareas registradas.</p>
                    <p className="mt-2 text-sm">Comienza agregando una nueva tarea en el formulario.</p>
                  </motion.div>
                ) : (
                  tasks.map(task => (
                    <TaskItem
                      key={task.id}
                      task={task}
                      onEdit={setTaskToEdit}
                      onDelete={handleDeleteTask}
                    />
                  ))
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default App;