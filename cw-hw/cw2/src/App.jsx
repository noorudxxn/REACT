import "./App.css";

function App() {
  const name = "Alex";
  const age = 20;
  const isStudent = true;
  const favoriteHobbies = ["Reading", "Hiking", "Coding"];
  const headingColor = "lightblue";
  let hobbyList = [];
  for (let i = 0; i < favoriteHobbies.length; i++) {
    hobbyList.push(
      <li key={i}>{favoriteHobbies[i]}</li>
    );
  }
  function showEnthusiasm() {
    document.getElementById("message").innerHTML =
      "Hello from React! I love my hobbies!";
    document.getElementById("heading").style.backgroundColor =
      headingColor;
  }

  return (
    <div className="container mt-5">
      {/* Heading */}
      <h1 id="heading" className="text-center p-3 mb-4">
        Personal Information and Hobbies
      </h1>
      {/* Personal Information Card */}
      <div className="card shadow p-3 mb-4 personal-card">
        <div className="card-body text-center">
          <h3 className="card-title">Personal Details</h3>
          <p>Name: {name}</p>
          <p>Age: {age}</p>
          <p>Is Student: {String(isStudent)}</p>
        </div>
      </div>
      {/* Hobbies using for loop */}
      <div className="mb-4">
        <h3>My Hobbies (Using For Loop)</h3>
        <ul className="hobby-list">
          {hobbyList}
        </ul>
      </div>
      {/* Hobbies using map() */}
      <div className="mb-4">
        <h3>My Hobbies (Using Map)</h3>
        <ul className="hobby-list">
          {favoriteHobbies.map((hobby, index) => (
            <li key={index}>{hobby}</li>
          ))}
        </ul>
      </div>
      {/* Button */}
      <button
        className="btn btn-primary"
        onClick={showEnthusiasm}
      >
        Show Enthusiasm
      </button>
      {/* Message */}
      <p id="message" className="mt-3">
        Click the button to see my enthusiasm!
      </p>
    </div>
  );
}

export default App;