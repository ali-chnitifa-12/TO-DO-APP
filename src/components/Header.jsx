import { motion } from 'framer-motion';
import { FaSearch, FaMoon, FaSun, FaBars } from 'react-icons/fa';
import useTheme from '../hooks/useTheme';
import useTodos from '../hooks/useTodos';
import { format } from 'date-fns';

const Header = ({ onMenuClick }) => {
    const { theme, toggleTheme } = useTheme();
    const { searchQuery, setSearchQuery } = useTodos();

    return (
        <header className="h-16 flex items-center justify-between px-6 border-b border-slate-200 dark:border-zinc-700 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-md sticky top-0 z-20">
            <div className="flex items-center gap-4 md:hidden">
                <button
                    onClick={onMenuClick}
                    className="text-slate-600 dark:text-slate-300 p-2 rounded-md hover:bg-slate-100 dark:hover:bg-zinc-800"
                >
                    <FaBars />
                </button>
                <div className="font-bold text-lg text-slate-800 dark:text-white">
                    TaskMaster
                </div>
            </div>

            <div className="hidden md:flex items-center text-slate-500 dark:text-slate-400 text-sm font-medium">
                {format(new Date(), 'EEEE, MMMM do yyyy')}
            </div>

            <div className="flex items-center gap-4 flex-1 md:flex-none justify-end">
                <div className="relative group w-full md:w-64">
                    <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                    <input
                        type="text"
                        placeholder="Search tasks..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-slate-100 dark:bg-zinc-800 text-slate-800 dark:text-slate-200 pl-10 pr-4 py-2 rounded-lg border-transparent focus:border-blue-500 focus:bg-white dark:focus:bg-zinc-800 focus:ring-2 focus:ring-blue-500/20 transition-all outline-none"
                    />
                </div>

                <button
                    onClick={toggleTheme}
                    className="p-2 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors"
                >
                    <motion.div
                        initial={false}
                        animate={{ rotate: theme === 'dark' ? 180 : 0 }}
                    >
                        {theme === 'dark' ? <FaSun /> : <FaMoon />}
                    </motion.div>
                </button>
            </div>
        </header>
    );
};

export default Header;
