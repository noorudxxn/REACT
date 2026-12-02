import "./App.css";

function App() {
  let students = [
                  { name: "Glen", age: 23, gender: "Male", location: "Kollam" },
                  { name: "Rahul", age: 22, gender: "Male", location: "Eastfort" },
                  { name: "Sajith", age: 22, gender: "Male", location: "Balaramapuram" },
                  { name: "Noorudeen", age: 23, gender: "Male", location: "Kaniyapuram" }
                 ];

  return (
   <div className="container mt-5">
      <h2 className="text-center mb-4">Student Details</h2>
      <div className="row">
        {students.length > 0 ? (
        students.map((item, index) => (
          <div className="col-md-4 mb-3" key={index}>
            <div className="card shadow p-3 text-center">
              <h4 className="text-primary">{item.name}</h4>
              <p>Age: {item.age}</p>
              <p>Gender: {item.gender}</p>
              <p>Location: {item.location}</p>
            </div>
          </div>
        ))

        ) : (
          <h4 className="text-center mb-4 text-danger"> No Result Found</h4>
        )}

      </div>
    </div>
  );
}

export default App;






    