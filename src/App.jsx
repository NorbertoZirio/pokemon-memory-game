import { useState } from "react";
import HeaderCreator from "./components/header";
import ScoreBoard from "./components/scoreboard";
import Card from "./components/card";
import "./styles/App.css";


const pokedex = [
  "pikachu",
  "lucario",
  "bulbasaur",
  "squirtle",
  "snorlax",
  "gengar",
  "charizard",
  "dragonite",
  "gyarados",
  "umbreon",
  "machamp",
  "lapras",
  "mewtwo",
  "scizor",
];


function App() {
  const [order, setOrder]= useState(pokedex)
  const [score, setScore] = useState(0);
  const [max, setMax] = useState(0);
  const [check, setCheck]= useState([])

  

  const manageClick = (pokemon) => {
    const newScore = score + 1;
    const newMax = Math.max(max, newScore);

    setScore(newScore);
    setMax(newMax);
    
    
    if (!check.includes(pokemon)) {
      setCheck((prev) => [...prev, pokemon]);
    } else {
      setScore(0)
      setCheck([])
      setMax(prev=>(prev-1))
    }

    setOrder((prev) => [...prev].sort(() => Math.random() - 0.5));
    
  };
  console.log(check)
  return (
    <>
      <HeaderCreator />
      <ScoreBoard score={score} max={max} />
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-around" }}>
        {order.map((pokemon) => (
          <Card key={pokemon} pokemon={pokemon} onClickCard={()=>manageClick(pokemon)} />
        ))}
      </div>
    </>
  );
}

export default App;
