import Layout from './components/Layout';
import TodoList from './components/TodoList'; // We will create this next
import AddTodo from './components/AddTodo';   // We will create this next
import { motion } from 'framer-motion';

function App() {
  return (
    <Layout>
      <div className="space-y-8 pb-10">
        <div className="space-y-2">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold text-slate-900 dark:text-white"
          >
            Good day, User/
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-500 dark:text-slate-400"
          >
            Here are your tasks for today.
          </motion.p>
        </div>

        <AddTodo />
        <TodoList />
      </div>
    </Layout>
  );
}

export default App;
