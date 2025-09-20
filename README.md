# useEffect

## Learning Goals

- [ ] Fetch data in a React application using useEffect
- [ ] Handle side effects in functional components
- [ ] Use the dependency array to control when useEffect runs
- [ ] Update state based on API responses

## Json-server

For this lesson, we’ll be working with **json-server**, which acts as a mock API. It serves data from a simple `db.json` file as though it were a real REST API. For example, visiting `http://localhost:3000/characters` returns a list of characters, and `http://localhost:3000/characters/<character_id>` returns a specific character.

This is **not** a replacement for a proper API and should never be used in production code, but it’s a good short-term solution when you’re focusing on the frontend.

We will also use **pagination**, which means splitting data into smaller chunks and sending only a portion with each request.

The endpoint for that is:  
`http://localhost:3000/characters?_start=<starting number>&_end=<ending number>`

## useEffect

`useEffect` is a **hook**, a special React function that manages **state** and the **lifecycle** of a component.

## React Component Lifecycle

React components go through three phases:

1. **Mounting Phase** – When the component is rendered for the first time.
2. **Updating Phase** – When the component re-renders due to state or prop changes.
3. **Unmounting Phase** – When the component is removed from the DOM.

## useEffect

Hooks are special React functions that let us hook into specific parts of a component’s lifecycle.  
For example, the **`useState`** hook triggers a component update when the state changes.  
The **`useEffect`** hook lets us run code at chosen points in that lifecycle:

- **Mounting or Updating:** The callback you pass to `useEffect` runs whenever the component renders—either when it first mounts or when it updates.
- **Dependency Array:** If you provide a second argument called the **dependency array**, the callback runs only when the component mounts and whenever any variable in that array changes.
- **Cleanup on Unmount:** If the callback returns a function, that function runs when the component is unmounted.

```
import { useEffect } from "react";

function MyComponent() {
    useEffect(() => {
        console.log("Component has mounted!");

        return () => {
            console.log("Component is unmounting!");
        };
    }, []);

    return <div>Hello, React!</div>;
}
```

In this example:

- The effect runs once when the component mounts because the dependency array is empty ([]).

- The function returned inside useEffect runs when the component unmounts

### Use Case: Fetching Data with `useEffect`

```
import { useEffect, useState } from "react";

function DataFetcher() {
  const [data, setData] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const response = await fetch("https://example.com/resource");
      const result = await response.json();
      setData(result);
    }
    fetchData();
  }, [url]); // Runs again if the URL changes

  return <div>{data ? data : "Loading..."}</div>;
}
```

## !!!! Common Gotcha: The Dependency Array !!!!!

In React, **updating state causes a component to re-render**.

- If you **omit the dependency array**, the effect **runs after every render**, which can lead to an **infinite loop**.
- Always include a **dependency array (`[]`)** when you want the effect to run **only once on mount**.

# Lab Deliverables

### 0. Set up

1. Navigate into your project folder
2. Install dependencies: npm install
3. Start the dev server: npm run dev
4. Open http://localhost:5173/
5. Open a second terminal and enter `npx json-server --watch db.json --port 3000` to run the json server. **Note you must be in the same directory as the db.json in order for this to work**

### 1. Fetch Data with useEffect

- Add **imports** for `useEffect` and `useState` from React.
- Create **state**: define `characters` with `useState([])`.
- Load data **on mount**: call your fetch function inside `useEffect` (with an empty dependency array).
- **Fetch characters** from `http://localhost:3000/characters` and call `setCharacters` with the results.
- **Pass state** to the UI: provide `characters` as a prop to the **Cards** component.
- **Run the app** with `npm run start` and verify the characters render.

<details>
  <summary>Click Here to view solution</summary>

```

import { useEffect, useState } from "react";
import Cards from "./components/Cards";
import "./App.css";

function App() {
  const [characters, setCharacters] = useState([]);

  useEffect(() => {
    fetchCharacters();
  }, []);

  const fetchCharacters = async () => {
    let res = await fetch(`http://localhost:3000/characters`);
    let data = await res.json();
    setCharacters(data.results);
  };



  return (
    <div className="App">
      <h1>Star Wars Characters</h1>
      <div className="main-container ">
        <div clssName>
          <div>
            <Cards characters={characters} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

```

</details>

### 2. Fetch one

- Add **local state** for selection: create `selectedCharacter` with `useState()` to store the fetched character object.
- Create a **fetch-by-id helper**: write an async function `fetchCharacterById(id)` that
  - builds the URL `http://localhost:3000/characters/${id}`,
  - fetches the resource and checks `response.ok`,
  - parses the response with `await response.json()`,
  - calls `setSelectedCharacter(data)`,
  - and handles errors in a `catch` block.
- Wire up **click behavior**: in your list rendering, add `onClick={() => fetchCharacterById(c.id)}` to each card so clicking a card fetches that specific character.
- Render the **detail panel conditionally**: if `selectedCharacter` exists, show `<CardDetail character={selectedCharacter} />`; otherwise leave it hidden.

<details>
  <summary>Click Here to view solution</summary>

```
import {useState } from "react";
import CardDetail from "./CardDetail";

const Cards = ({ characters }) => {
  const [selectedCharacter, setSelectedCharacter] = useState();

  const fetchCharacterById = async (id) => {
    try {
      const response = await fetch(`http://localhost:3000/characters/${id}`);
      if (!response.ok) {
        throw new Error("Character not found");
      }
      const data = await response.json();
      setSelectedCharacter(data);
    } catch (error) {
      console.error("Error fetching character:", error);
    }
  };

  return (
    <div className="cards">
      {characters.map((c, index) => (
        <div
          key={index}
          className="card"
          onClick={() => fetchCharacterById(c.id)}
        >
          {c.name}
        </div>
      ))}
      {selectedCharacter && <CardDetail character={selectedCharacter} />}
    </div>
  );
};
export default Cards;
```

</details>

### 3. Re-render on dependency update

- **Create a `page` state variable** using `useState([0, 5])` to track the number of characters rendered perpage.

- **Modify `fetchCharacters`** to accept `page` as an argument and include it in the API request URL like so`http://localhost:3000/characters?_start=${page[0]}&_end=${page[1]}`

- .**Update `useEffect`** to call `fetchCharacters(page)` whenever `page` changes, ensuring new data is loaded dynamically.

- **Implement navigation buttons:**
  - A **Next** button increments `page` by the number of characters you want rendered at a time (such as 5).
  - A **Back** button decrements `page` but is disabled when `page === 1` and when we reach the end of our character list.

<details>
  <summary>Click Here to view solution</summary>

```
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
```

</details>

## Submission Instructions

1. Push your code to GitHub.
2. Submit the link to your GitHub repository URL.
