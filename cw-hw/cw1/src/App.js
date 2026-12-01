import React from 'react';
import './App.css';

// Import internal image
import welcomeImage from './images/welcome.jpg';

function App() {

  const userName = "Noorudeen";

  console.log("React app started");

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">

      <div className="card shadow p-4 text-center" style={{ width: "450px" }}>

        <h2 style={{
          color: "blue",
          fontWeight: "bold",
          marginBottom: "20px"
        }}>
          Welcome to React Learning, {userName}
        </h2>

        {/* Internal Image */}
        <img
          src={welcomeImage}
          alt="Internal"
          className="img-fluid rounded mb-3 mx-auto"
          style={{ width: "200px" }}
        />

        {/* External Image */}
        <img
          src="https://picsum.photos/400/200"
          alt="External"
          className="img-fluid rounded mb-3 mx-auto"
        />

        <p className="text-muted fs-5">
          This is your first card with images and styles!
        </p>

      </div>

    </div>
  );
}

export default App;