import React from 'react';
import { motion } from 'framer-motion';

export const TaskItem = ({ task, onEdit, onDelete }) => {
    // Mantengo los sutiles para prioridades para no romper legibilidad de alertas
    const priorityColors = {
        Baja: 'bg-green-50 text-green-700 border border-green-200',
        Media: 'bg-yellow-50 text-yellow-600 border border-yellow-200',
        Alta: 'bg-red-50 text-red-700 border border-red-200',
    };

    const statusColors = {
        Pendiente: 'bg-gray-100 text-gray-600 border border-gray-200',
        'En Progreso': 'bg-blue-50 text-blue-700 border border-blue-200',
        Completada: 'bg-purple-50 text-purple-700 border border-purple-200',
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 15, scale: 0.95 },
        visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 300, damping: 20 } },
        exit: { opacity: 0, scale: 0.9, x: -10, transition: { duration: 0.2 } },
        hover: { scale: 1.01, boxShadow: "0 10px 20px -5px rgba(40, 75, 99, 0.15)", transition: { duration: 0.2 } }
    };

    return (
        // CAMBIO ESTÉTICO: Contenedor con bordes suaves de la paleta y texto principal en Graphite (#353535)
        <motion.div 
            className="p-6 bg-white rounded-2xl shadow-sm border border-[#d9d9d9] flex flex-col md:flex-row justify-between items-start md:items-center gap-5"
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            whileHover="hover"
            layout
        >
            <div className="space-y-2.5 flex-1">
                <div className="flex items-center gap-2.5 flex-wrap">
                    <h4 className="font-bold text-[#353535] text-xl tracking-tight">{task.title}</h4>
                    <span className={`text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider ${priorityColors[task.priority]}`}>
                        {task.priority}
                    </span>
                    <span className={`text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider ${statusColors[task.status]}`}>
                        {task.status}
                    </span>
                </div>
                <p className="text-[#353535]/80 text-base leading-relaxed">{task.description || 'Sin descripción adicional.'}</p>
                <div className="flex items-center gap-1.5 text-xs text-gray-400 pt-1">
                  <svg className="w-3.5 h-3.5 text-[#3c6e71]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                  <span>Creado el: {new Date(task.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
            </div>

            <div className="flex gap-2.5 w-full md:w-auto justify-end border-t border-gray-100 md:border-none pt-4 md:pt-0">
                <motion.button
                    onClick={() => onEdit(task)}
                    // CAMBIO ESTÉTICO: Botón editar estilizado con Yale Blue (#284b63)
                    className="flex items-center gap-1.5 px-4 py-2 text-sm font-bold text-[#284b63] border border-[#284b63]/30 rounded-xl hover:bg-[#284b63]/5 transition duration-150"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                    Editar
                </motion.button>
                <motion.button
                    onClick={() => onDelete(task.id)}
                    // CAMBIO ESTÉTICO: Botón eliminar con color Graphite (#353535) en lugar del rojo genérico para un look minimalista, manteniendo hover de advertencia
                    className="flex items-center gap-1.5 px-4 py-2 text-sm font-bold text-[#353535] border border-[#d9d9d9] rounded-xl hover:bg-red-50 hover:text-red-700 hover:border-red-200 transition duration-150"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                    Eliminar
                </motion.button>
            </div>
        </motion.div>
    );
};