
import { useState } from 'react';
import { Reorder, useDragControls, useMotionValue } from 'framer-motion';
import { FaCheck, FaTrash, FaPen, FaCalendarAlt, FaGripVertical } from 'react-icons/fa';
import useTodos from '../hooks/useTodos';
import clsx from 'clsx';
import { format } from 'date-fns';

const priorityColors = {
    low: 'text-blue-500 bg-blue-100 dark:bg-blue-900/30',
    medium: 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/30',
    high: 'text-red-500 bg-red-100 dark:bg-red-900/30',
};

const TodoItem = ({ todo }) => {
    const { toggleComplete, deleteTodo, updateTodo } = useTodos();
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(todo.text);
    const dragControls = useDragControls();

    const handleUpdate = () => {
        if (editText.trim() !== todo.text) {
            updateTodo(todo.id, { text: editText });
        }
        setIsEditing(false);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') handleUpdate();
        if (e.key === 'Escape') {
            setEditText(todo.text);
            setIsEditing(false);
        }
    };

    const y = useMotionValue(0);

    return (
        <Reorder.Item
            value={todo}
            id={todo.id}
            style={{ y }}
            dragListener={false}
            dragControls={dragControls}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, height: 0, overflow: 'hidden' }}
            whileDrag={{ scale: 1.02, boxShadow: "0px 5px 15px rgba(0,0,0,0.1)" }}
            className="bg-white dark:bg-zinc-800 rounded-xl border border-slate-200 dark:border-zinc-700 shadow-sm mb-3 overflow-hidden group select-none"
        >
            <div className="p-4 flex items-center gap-3">
                {/* Drag Handle (only visible on hover/touch) */}
                {!todo.completed && (
                    <div
                        className="text-slate-300 dark:text-zinc-600 cursor-grab active:cursor-grabbing opacity-0 group-hover:opacity-100 transition-opacity p-1"
                        onPointerDown={(e) => dragControls.start(e)}
                    >
                        <FaGripVertical />
                    </div>
                )}

                {/* Checkbox */}
                <button
                    onClick={() => toggleComplete(todo.id)}
                    className={clsx(
                        "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors flex-shrink-0",
                        todo.completed
                            ? "bg-blue-500 border-blue-500 text-white"
                            : "border-slate-300 dark:border-zinc-600 hover:border-blue-400"
                    )}
                >
                    {todo.completed && <FaCheck className="text-xs" />}
                </button>

                {/* Content */}
                <div className="flex-1 min-w-0">
                    {isEditing ? (
                        <input
                            type="text"
                            value={editText}
                            onChange={(e) => setEditText(e.target.value)}
                            onBlur={handleUpdate}
                            onKeyDown={handleKeyDown}
                            autoFocus
                            className="w-full bg-transparent border-b border-blue-500 outline-none text-slate-800 dark:text-slate-200"
                        />
                    ) : (
                        <div className="flex flex-col">
                            <span
                                className={clsx(
                                    "text-slate-800 dark:text-slate-200 transition-all truncate",
                                    todo.completed && "text-slate-400 dark:text-slate-500 line-through"
                                )}
                            >
                                {todo.text}
                            </span>
                            <div className="flex items-center gap-2 mt-1">
                                {todo.priority && (
                                    <span className="flex items-center gap-1 text-[10px] uppercase font-bold tracking-wider text-slate-500 dark:text-slate-400">
                                        <span className={clsx("w-2 h-2 rounded-full", priorityColors[todo.priority])} />
                                        {todo.priority}
                                    </span>
                                )}
                                {todo.category && todo.category !== 'all' && (
                                    <span className="text-[10px] font-medium px-1.5 py-0.5 bg-slate-100 dark:bg-zinc-700 text-slate-500 dark:text-slate-400 rounded">
                                        {todo.category}
                                    </span>
                                )}
                                {todo.dueDate && (
                                    <span className="flex items-center gap-1 text-xs text-slate-400">
                                        <FaCalendarAlt className="text-[10px]" />
                                        {format(new Date(todo.dueDate), 'MMM d')}
                                    </span>
                                )}
                            </div>
                        </div>
                    )}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    {!isEditing && !todo.completed && (
                        <button
                            onClick={() => setIsEditing(true)}
                            className="p-2 text-slate-400 hover:text-blue-500 transition-colors"
                        >
                            <FaPen className="text-sm" />
                        </button>
                    )}
                    <button
                        onClick={() => deleteTodo(todo.id)}
                        className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                    >
                        <FaTrash className="text-sm" />
                    </button>
                </div>
            </div>
        </Reorder.Item>
    );
};

export default TodoItem;
