
import { motion } from 'framer-motion';
import {
    FaTasks,
    FaCalendarDay,
    FaCalendarAlt,
    FaCheckCircle,
    FaStar,
    FaList,
    FaTimes, // Import FaTimes
} from 'react-icons/fa';
import useTodos from '../hooks/useTodos';
import clsx from 'clsx';

const Sidebar = ({ isOpen, onClose }) => {
    const { filter, setFilter, todos, category, setCategory } = useTodos();

    const navItems = [
        { id: 'all', label: 'All Tasks', icon: FaTasks },
        { id: 'active', label: 'Active', icon: FaStar },
        { id: 'completed', label: 'Completed', icon: FaCheckCircle },
    ];

    // Calculate counts
    const getCount = (id) => {
        if (id === 'all') return todos.length;
        if (id === 'active') return todos.filter((t) => !t.completed).length;
        if (id === 'completed') return todos.filter((t) => t.completed).length;
        return 0;
    };

    return (
        <motion.aside
            className={clsx(
                "fixed md:static inset-y-0 left-0 index-30 z-30 w-64 bg-slate-100 dark:bg-zinc-800 border-r border-slate-200 dark:border-zinc-700 p-6 flex flex-col transform transition-transform duration-300 ease-in-out md:translate-x-0",
                isOpen ? "translate-x-0" : "-translate-x-full"
            )}
        >
            <div className="flex items-center justify-between mb-10 px-2">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
                        <FaCheckCircle />
                    </div>
                    <h1 className="text-xl font-bold text-slate-800 dark:text-white">
                        TaskMaster
                    </h1>
                </div>
                <button onClick={onClose} className="md:hidden text-slate-500 hover:text-slate-800 dark:hover:text-white">
                    <FaTimes />
                </button>
            </div>

            <nav className="space-y-1">
                {navItems.map((item) => {
                    const isActive = filter === item.id && category === 'all'; // Active if filter matches AND no specific category
                    const Icon = item.icon;

                    return (
                        <button
                            key={item.id}
                            onClick={() => {
                                setFilter(item.id);
                                setCategory('all');
                            }}
                            className={clsx(
                                'w-full flex items-center justify-between px-3 py-2 rounded-lg transition-colors relative',
                                isActive
                                    ? 'text-blue-600 dark:text-blue-400 font-medium'
                                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-zinc-700'
                            )}
                        >
                            <div className="flex items-center gap-3 relative z-10">
                                <Icon className="text-lg" />
                                <span>{item.label}</span>
                            </div>
                            <span
                                className={clsx(
                                    'text-sm relative z-10',
                                    isActive ? 'bg-blue-100 dark:bg-blue-900/30 px-2 py-0.5 rounded-md' : ''
                                )}
                            >
                                {getCount(item.id)}
                            </span>

                            {isActive && (
                                <motion.div
                                    layoutId="activeNav"
                                    className="absolute inset-0 bg-white dark:bg-zinc-700 shadow-sm rounded-lg"
                                    initial={false}
                                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                                />
                            )}
                        </button>
                    );
                })}
            </nav>

            <div className="mt-8">
                <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-3 mb-4">
                    Categories
                </h3>
                <div className="space-y-1">
                    {['Personal', 'Work', 'Shopping', 'Health'].map((cat) => {
                        const isCatActive = category === cat;
                        return (
                            <button
                                key={cat}
                                onClick={() => setCategory(cat)}
                                className={clsx(
                                    "w-full flex items-center gap-3 px-3 py-2 cursor-pointer transition-colors text-left rounded-lg",
                                    isCatActive
                                        ? "text-blue-600 dark:text-blue-400 font-medium bg-blue-50 dark:bg-blue-900/20"
                                        : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-zinc-700"
                                )}
                            >
                                <div className={clsx("w-2 h-2 rounded-full", isCatActive ? "bg-blue-600" : "bg-slate-400")}></div>
                                <span>{cat}</span>
                            </button>
                        );
                    })}
                </div>
            </div>
        </motion.aside>
    );
};

export default Sidebar;
