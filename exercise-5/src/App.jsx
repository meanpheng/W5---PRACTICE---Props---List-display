import Card from "./components/Card.jsx";
import { PEOPLE } from "./data.js";

function App() {
  return (
    <>
      <h2 style={{ textAlign: "center" }}>Example</h2>

      <ul className="card-list">
        {PEOPLE.map((person) => (
          <Card key={person.id} item={person} />
        ))}
      </ul>
    </>
  );
}

export default App;
