import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export const TaskForm = ({ onSubmit, taskToEdit, onCancelEdit }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState('Media');
    const [status, setStatus] = useState('Pendiente');

    useEffect(() => {
        if (taskToEdit) {
            setTitle(taskToEdit.title);
            setDescription(taskToEdit.description);
            setPriority(taskToEdit.priority);
            setStatus(taskToEdit.status);
        } else {
            resetForm();
        }
    }, [taskToEdit]);

    const resetForm = () => {
        setTitle('');
        setDescription('');
        setPriority('Media');
        setStatus('Pendiente');
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim()) return;

        onSubmit({ title, description, priority, status });
        resetForm();
    };

    // CAMBIO ESTÉTICO: Inputs estilizados con bordes Alabaster Grey (#d9d9d9) y focus en Yale Blue (#284b63)
    const inputClasses = "w-full px-4 py-2.5 bg-white border border-[#d9d9d9] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#284b63]/30 focus:border-[#284b63] transition shadow-sm text-[#353535] placeholder:text-gray-400";

    return (
        // CAMBIO ESTÉTICO: Tarjeta con borde e indicadores en Graphite (#353535)
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl shadow-xl border border-[#d9d9d9] space-y-6">
            <motion.h3 
              className="text-2xl font-extrabold text-[#353535] tracking-tight"
              key={taskToEdit ? 'edit' : 'new'}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
                {taskToEdit ? 'Editar Tarea 📝' : 'Nueva Tarea 🚀'}
            </motion.h3>

            <div className="space-y-1.5">
                <label className="block text-sm font-bold text-[#353535]/90">Título de la Tarea</label>
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className={inputClasses}
                    placeholder="Ej. Diseñar Dashboard Interactivo"
                    required
                />
            </div>

            <div className="space-y-1.5">
                <label className="block text-sm font-bold text-[#353535]/90">Descripción</label>
                <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className={`${inputClasses} resize-none`}
                    placeholder="Detalles específicos de la actividad..."
                    rows={4}
                />
            </div>

            <div className="grid grid-cols-2 gap-5">
                <div className="space-y-1.5">
                    <label className="block text-sm font-bold text-[#353535]/90">Prioridad</label>
                    <select
                        value={priority}
                        onChange={(e) => setPriority(e.target.value)}
                        className={`${inputClasses} appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20"%3E%3Cpath stroke="%23284b63" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M6 8l4 4 4-4"/%3E%3C/svg%3E')] bg-no-repeat bg-[right_0.75rem_center] bg-[length:1.25em_1.25em]`}
                    >
                        <option value="Baja">🟢 Baja</option>
                        <option value="Media">🟡 Media</option>
                        <option value="Alta">🔴 Alta</option>
                    </select>
                </div>

                <div className="space-y-1.5">
                    <label className="block text-sm font-bold text-[#353535]/90">Estado</label>
                    <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                        className={`${inputClasses} appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20"%3E%3Cpath stroke="%23284b63" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M6 8l4 4 4-4"/%3E%3C/svg%3E')] bg-no-repeat bg-[right_0.75rem_center] bg-[length:1.25em_1.25em]`}
                    >
                        <option value="Pendiente">⚪ Pendiente</option>
                        <option value="En Progreso">🔵 En Progreso</option>
                        <option value="Completada">🟣 Completada</option>
                    </select>
                </div>
            </div>

            <div className="flex gap-3 pt-4">
                <motion.button
                    type="submit"
                    // CAMBIO ESTÉTICO: Botón usando gradiente interactivo de Yale Blue (#284b63) a Stormy Teal (#3c6e71)
                    className="flex-1 bg-gradient-to-r from-[#284b63] to-[#3c6e71] text-white py-3 rounded-xl font-bold transition duration-150 shadow-md hover:shadow-lg hover:brightness-110"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                >
                    {taskToEdit ? 'Guardar Cambios' : 'Agregar Tarea'}
                </motion.button>
                {taskToEdit && (
                    <motion.button
                        type="button"
                        onClick={onCancelEdit}
                        // CAMBIO ESTÉTICO: Botón cancelar usando Alabaster Grey (#d9d9d9)
                        className="px-6 bg-[#d9d9d9] text-[#353535] py-3 rounded-xl font-bold hover:bg-[#d9d9d9]/80 transition duration-150 border border-[#d9d9d9]"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                    >
                        Cancelar
                    </motion.button>
                )}
            </div>
        </form>
    );
};