import React from 'react';
import SwapiList from './components/SwapiList';
import Todo from './components/Todo';

function App() {
    return (
        <div className="App">
            <h1>SWAPI + Redux Thunk + TODO</h1>
            <SwapiList />
            <Todo />
        </div>
    );
}

export default App;
