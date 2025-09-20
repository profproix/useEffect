import { useEffect, useState } from "react";
import Cards from "./components/Cards";
import "./App.css";

function App() {
  const [characters, setCharacters] = useState([]);
  const [page, setPage] = useState([0, 5]);
  useEffect(() => {
    fetchCharacters();
  }, [page]);
  const fetchCharacters = async () => {
    try {
      const response = await fetch(
        `http://localhost:3000/characters?_start=${page[0]}&_end=${page[1]}`
      );
      if (!response.ok) {
        throw new Error("There was en error");
      }

      const data = await response.json();
      setCharacters(data);
    } catch (e) {
      console.error("Error:", e);
    }
  };
  const onClickNext = () => {
    if (page[1] < 35) {
      setPage((prev) => [prev[0] + 5, prev[1] + 5]);
    } else {
      setPage([0, 5]);
    }
  };
  const onClickBack = () => {
    console.log(page);
    if (page[0] <= 0) {
      setPage([30, 35]);
    } else {
      console.log(page);
      setPage((prev) => [prev[0] - 5, prev[1] - 5]);
    }
  };
  return (
    <div className="App">
      <h1>Star Wars Characters</h1>
      <div className="main-container ">
        <div clssName>
          <div>
            <Cards characters={characters} />
            <button onClick={onClickBack}>Back</button>
            <button onClick={onClickNext}>Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
