import React from 'react';
import Navbar from './navbar.jsx';
import Router from './router';

function App() {
  return (
    <div>
      <Navbar />
      <div className="container mt-4">
        <Router />
      </div>
    </div>
  );
}

export default App;
