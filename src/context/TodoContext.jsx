import { createContext, useEffect, useReducer } from 'react';
import { v4 as uuidv4 } from 'uuid';

const TodoContext = createContext();

const initialState = {
    todos: [],
    filter: 'all', // all, active, completed
    category: 'all', // all, Personal, Work, etc.
    searchQuery: '',
};

const todoReducer = (state, action) => {
    switch (action.type) {
        case 'SET_TODOS':
            return { ...state, todos: action.payload };
        case 'ADD_TODO':
            return { ...state, todos: [action.payload, ...state.todos] };
        case 'DELETE_TODO':
            return {
                ...state,
                todos: state.todos.filter((todo) => todo.id !== action.payload),
            };
        case 'UPDATE_TODO':
            return {
                ...state,
                todos: state.todos.map((todo) =>
                    todo.id === action.payload.id
                        ? { ...todo, ...action.payload.updates }
                        : todo
                ),
            };
        case 'TOGGLE_COMPLETE':
            return {
                ...state,
                todos: state.todos.map((todo) =>
                    todo.id === action.payload
                        ? { ...todo, completed: !todo.completed }
                        : todo
                ),
            };
        case 'REORDER_TODOS':
            return { ...state, todos: action.payload };
        case 'SET_FILTER':
            return { ...state, filter: action.payload };
        case 'SET_CATEGORY':
            return { ...state, category: action.payload };
        case 'SET_SEARCH_QUERY':
            return { ...state, searchQuery: action.payload };
        default:
            return state;
    }
};

export const TodoProvider = ({ children }) => {
    const [state, dispatch] = useReducer(todoReducer, initialState, (initial) => {
        // Initialize from local storage
        if (typeof window !== 'undefined') {
            const storedTodos = localStorage.getItem('todos');
            return storedTodos
                ? { ...initial, todos: JSON.parse(storedTodos) }
                : initial;
        }
        return initial;
    });

    // Persist to local storage whenever todos change
    useEffect(() => {
        localStorage.setItem('todos', JSON.stringify(state.todos));
    }, [state.todos]);

    // Actions
    const addTodo = (text, priority = 'medium', dueDate = null, category = 'Personal') => {
        const newTodo = {
            id: uuidv4(),
            text,
            completed: false,
            priority, // low, medium, high
            category,
            dueDate,
            createdAt: new Date().toISOString(),
        };
        dispatch({ type: 'ADD_TODO', payload: newTodo });
    };

    const deleteTodo = (id) => {
        dispatch({ type: 'DELETE_TODO', payload: id });
    };

    const updateTodo = (id, updates) => {
        dispatch({ type: 'UPDATE_TODO', payload: { id, updates } });
    };

    const toggleComplete = (id) => {
        dispatch({ type: 'TOGGLE_COMPLETE', payload: id });
    };

    const reorderTodos = (newOrder) => {
        dispatch({ type: 'REORDER_TODOS', payload: newOrder });
    };

    const setFilter = (filter) => {
        dispatch({ type: 'SET_FILTER', payload: filter });
    };

    const setCategory = (category) => {
        dispatch({ type: 'SET_CATEGORY', payload: category });
    };

    const setSearchQuery = (query) => {
        dispatch({ type: 'SET_SEARCH_QUERY', payload: query });
    };

    // Derived state: Filtered todos
    const filteredTodos = state.todos.filter((todo) => {
        const matchesFilter =
            state.filter === 'all'
                ? true
                : state.filter === 'active'
                    ? !todo.completed
                    : todo.completed;

        const matchesCategory =
            state.category === 'all'
                ? true
                : (todo.category || 'Personal') === state.category;

        const matchesSearch = todo.text
            .toLowerCase()
            .includes(state.searchQuery.toLowerCase());

        return matchesFilter && matchesCategory && matchesSearch;
    });

    const value = {
        todos: state.todos,
        filteredTodos,
        filter: state.filter,
        category: state.category,
        searchQuery: state.searchQuery,
        addTodo,
        deleteTodo,
        updateTodo,
        toggleComplete,
        reorderTodos,
        setFilter,
        setCategory,
        setSearchQuery,
    };

    return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
};

export default TodoContext;
