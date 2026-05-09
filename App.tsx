import React from 'react';
import Questionnaire from './components/Questionnaire';
import Dashboard from './components/Dashboard';

function App() {
  return (
    <div className="app">
      <h1>Numéric'Emploi</h1>
      <Questionnaire />
      <Dashboard />
    </div>
  );
}

export default App;
