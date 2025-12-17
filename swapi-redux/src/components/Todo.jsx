import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTodo, clearTodos } from '../store/todoSlice';

const Todo = () => {
    const [text, setText] = useState('');
    const dispatch = useDispatch();
    const todos = useSelector(state => state.todo.todos);

    const handleAdd = () => {
        if (text.trim() !== '') {
            dispatch(addTodo(text));
            setText('');
        }
    };

    const handleClear = () => {
        dispatch(clearTodos());
    };

    return (
        <div>
            <input
                type="text"
                value={text}
                onChange={e => setText(e.target.value)}
                placeholder="Add todo"
            />
            <button onClick={handleAdd}>Add</button>

            <ul>
                {todos.map((todo, index) => (
                    <li key={index}>{todo}</li>
                ))}
            </ul>

            <footer>
                <button onClick={handleClear}>Clear TODOs</button>
            </footer>
        </div>
    );
};

export default Todo;
