import { useState } from "react";
import "./App.css";

function App() {

  // Favorite Foods
  const favoriteFoods = ["Pizza", "Burger", "Biriyani", "Ice Cream", "Pasta"];

  // State to store the message
  const [message, setMessage] = useState("Select a food that you love!");

  // Function to display message
  function showFood(food) {
    setMessage("I love " + food + "!");
  }

  return (
    <div className="container mt-5">

      <h1 className="text-center mb-4">My Favorite Foods</h1>

      <div className="card p-4 shadow">

        <h3 className="mb-3">Food List</h3>

        <ul className="list-group">

          {favoriteFoods.map((food, index) => (

            <li key={index} className="list-group-item d-flex justify-content-between align-items-center">

              {food}

              <button
                className="btn btn-primary btn-sm"
                onClick={() => showFood(food)}
              >
                Love It!
              </button>

            </li>

          ))}

        </ul>

        <p className="mt-4 text-center fs-5">
          {message}
        </p>

      </div>

    </div>
  );
}

export default App;