import React, { useState, useEffect } from "react";

function App() {
  const [user, setUser] = useState("Guest");

  useEffect(() => {
    if (user !== "Guest") {
      console.log(`User changed to ${user}`);
    }
  }, [user]);

  const login = () => {
    setUser("Alice");
  };

  return (
    <div>
      <h1>Welcome, {user}!</h1>

      <button onClick={login}>
        Login as Alice
      </button>
    </div>
  );
}

export default App;