import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlus, FaCalendarAlt, FaFlag } from 'react-icons/fa';
import useTodos from '../hooks/useTodos';
import clsx from 'clsx';
import { format } from 'date-fns';

const AddTodo = () => {
    const { addTodo } = useTodos();
    const [text, setText] = useState('');
    const [priority, setPriority] = useState('medium');
    const [category, setCategory] = useState('Personal');
    const [dueDate, setDueDate] = useState('');
    const [isExpanded, setIsExpanded] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!text.trim()) return;
        addTodo(text, priority, dueDate || null, category);
        setText('');
        setPriority('medium');
        setDueDate('');
        setCategory('Personal');
        setIsExpanded(false);
    };

    const priorityColors = {
        low: 'text-blue-500 bg-blue-100 dark:bg-blue-900/30',
        medium: 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/30',
        high: 'text-red-500 bg-red-100 dark:bg-red-900/30',
    };

    const categories = ['Personal', 'Work', 'Shopping', 'Health'];

    return (
        <div className="relative z-10">
            <form onSubmit={handleSubmit} className="relative">
                <div
                    className={clsx(
                        'bg-white dark:bg-zinc-800 rounded-2xl shadow-sm border border-slate-200 dark:border-zinc-700 transition-all duration-300 overflow-hidden',
                        isExpanded ? 'shadow-lg ring-2 ring-blue-500/20' : 'hover:shadow-md'
                    )}
                >
                    <div className="flex items-center px-4 py-3 gap-3">
                        <div className="text-slate-400">
                            <FaPlus />
                        </div>
                        <input
                            type="text"
                            placeholder="Add a new task..."
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            onFocus={() => setIsExpanded(true)}
                            className="flex-1 bg-transparent text-slate-800 dark:text-slate-200 placeholder-slate-400 outline-none"
                        />
                        {text && (
                            <motion.button
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                type="submit"
                                className="bg-blue-600 text-white px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                            >
                                Add
                            </motion.button>
                        )}
                    </div>

                    <AnimatePresence>
                        {isExpanded && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="border-t border-slate-100 dark:border-zinc-700 px-4 py-3 bg-slate-50 dark:bg-zinc-800/50 flex flex-col gap-3"
                            >
                                <div className="flex items-center gap-3 flex-wrap">
                                    {/* Priority Selector */}
                                    <div className="flex items-center bg-white dark:bg-zinc-700 rounded-lg p-1 border border-slate-200 dark:border-zinc-600">
                                        {['low', 'medium', 'high'].map((p) => (
                                            <button
                                                key={p}
                                                type="button"
                                                onClick={() => setPriority(p)}
                                                className={clsx(
                                                    'p-1.5 rounded-md transition-all',
                                                    priority === p ? 'bg-white dark:bg-zinc-600 shadow-sm' : 'hover:bg-slate-100 dark:hover:bg-zinc-600'
                                                )}
                                                title={`${p.charAt(0).toUpperCase() + p.slice(1)} Priority`}
                                            >
                                                <FaFlag className={clsx('text-xs',
                                                    p === 'low' ? 'text-blue-500' :
                                                        p === 'medium' ? 'text-yellow-500' : 'text-red-500'
                                                )} />
                                            </button>
                                        ))}
                                    </div>

                                    {/* Date Picker */}
                                    <div className="relative">
                                        <input
                                            type="date"
                                            value={dueDate}
                                            onChange={(e) => setDueDate(e.target.value)}
                                            className="absolute inset-0 opacity-0 cursor-pointer w-full"
                                        />
                                        <button
                                            type="button"
                                            className={clsx(
                                                "flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm transition-colors border",
                                                dueDate
                                                    ? "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-800"
                                                    : "bg-white dark:bg-zinc-700 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-zinc-600 hover:bg-slate-50"
                                            )}
                                        >
                                            <FaCalendarAlt className="text-xs" />
                                            <span>{dueDate ? format(new Date(dueDate), 'MMM d') : 'No Date'}</span>
                                        </button>
                                    </div>

                                    {/* Category Selector */}
                                    <div className="flex items-center gap-2">
                                        {categories.map(cat => (
                                            <button
                                                key={cat}
                                                type="button"
                                                onClick={() => setCategory(cat)}
                                                className={clsx(
                                                    "px-2 py-1 rounded text-xs transition-colors border",
                                                    category === cat
                                                        ? "bg-slate-800 text-white border-slate-800 dark:bg-white dark:text-zinc-900 dark:border-white"
                                                        : "bg-white dark:bg-zinc-700 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-zinc-600 hover:border-slate-300"
                                                )}
                                            >
                                                {cat}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {isExpanded && (
                    <div
                        className="fixed inset-0 z-[-1]"
                        onClick={() => {
                            if (!text) setIsExpanded(false);
                        }}
                    />
                )}
            </form>
        </div>
    );
};

export default AddTodo;
