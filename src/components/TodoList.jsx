import { Reorder, AnimatePresence, motion } from 'framer-motion';
import useTodos from '../hooks/useTodos';
import TodoItem from './TodoItem';

const TodoList = () => {
    const { filteredTodos, reorderTodos, filter, searchQuery } = useTodos();

    const isReorderEnabled = filter === 'all' && !searchQuery;

    const handleReorder = (newOrder) => {
        if (isReorderEnabled) {
            reorderTodos(newOrder);
        }
    };

    if (filteredTodos.length === 0) {
        return (
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20 text-slate-400 dark:text-zinc-600"
            >
                <p>No tasks found. Enjoy your day!</p>
            </motion.div>
        );
    }

    return (
        <Reorder.Group
            axis="y"
            values={filteredTodos}
            onReorder={handleReorder}
            className="space-y-0"
            variants={{
                hidden: { opacity: 0 },
                visible: {
                    opacity: 1,
                    transition: { staggerChildren: 0.1 }
                }
            }}
            initial="hidden"
            animate="visible"
        >
            <AnimatePresence mode='popLayout'>
                {filteredTodos.map((todo) => (
                    <TodoItem key={todo.id} todo={todo} />
                ))}
            </AnimatePresence>
        </Reorder.Group>
    );
};

export default TodoList;
