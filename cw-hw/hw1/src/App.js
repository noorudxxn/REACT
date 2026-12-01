import React from 'react';
import './App.css';

// Import internal image
import profileImage from './image/profile.jpg';

function App() {

  // Variables
  const personName = "glen";
  const description = "I am a Computer Science graduate interested in Web Development, React and Artificial Intelligence.";

  return (

    <div className="container d-flex justify-content-center align-items-center vh-100">

      {/* Internal CSS */}
      <style>
        {`
          .profile-card {
            width: 450px;
            border: 2px solid #333;
            padding: 25px;
            background-color: #f0f8ff;
            border-radius: 15px;
            text-align: center;
          }

          .profile-card h2 {
            color: blue;
            margin-bottom: 15px;
          }

          .profile-card img {
            border-radius: 10px;
            margin-bottom: 15px;
          }
        `}
      </style>

      {/* Profile Card */}
      <div className="profile-card shadow">

        <h2>{personName}</h2>

        <p>{description}</p>

        {/* Internal Image */}
        <h5>Internal Image</h5>

        <img
          src={profileImage}
          alt="Internal Profile"
          className="img-fluid"
          style={{ width: "200px" }}
        />

        {/* External Image */}
        <h5>External Image</h5>

        <img
          src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?cs=srgb&dl=pexels-italo-melo-881954-2379004.jpg&fm=jpg"
          alt="External Profile"
          className="img-fluid"
          style={{ width: "200px" }}
        />

      </div>

    </div>
  );
}

export default App;