import { useEffect, useState } from "react";
import Cards from "./components/Cards";
import "./App.css";

function App() {
  const [characters, setCharacters] = useState([]);

  return (
    <div className="App">
      <h1>Star Wars Characters</h1>
      <div className="main-container ">
        <div clssName>
          <div>
            <Cards characters={characters} />
            <button>Back</button>
            <button>Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
