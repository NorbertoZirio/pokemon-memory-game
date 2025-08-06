import { useEffect, useState } from "react";
import ScoreBoard from "./scoreboard";

export default function Card({pokemon= "Lucario", onClickCard}) {
  const [url, setUrl] = useState("");

  useEffect(() => {
    async function getImage(pokemon) {
      const promes = await fetch(
        `https://pokeapi.co/api/v2/pokemon-form/${pokemon}/`,
        { mode: "cors" }
      );

      const response = await promes.json();
      console.log(response.sprites.front_default);
      setUrl(response.sprites.front_default);
    }
    getImage(pokemon);
  }, [pokemon]);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "160px",
        height: "210px",
        background:
          "linear-gradient(-45deg, #d9d9d9 0%, #bfbfbf 25%, #a6a6a6 50%, #bfbfbf 75%, #d9d9d9 100%)",
        boxSizing: "border-box",
        borderRadius: "10px",
        borderColor: "gray",
        borderStyle: "solid",
        borderWidth: "5px",
        margin: "5px",
        boxShadow: "2px 2px 5px rgba(0, 0, 0, 0.5)",
      }}
      onClick={onClickCard}
    >
      {url ? <img src={url} alt={pokemon} /> : <h3>Cargando...</h3>}
      <h3>{pokemon}</h3>
    </div>
  );
}
