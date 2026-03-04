import { useEffect, useState } from "react";
import "./App.css";

interface Character {
  mal_id: number;
  name: string;
  images: {
    jpg: {
      image_url: string;
    };
  };
}

function App() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchCharacters = async () => {
      try {
        const response = await fetch(
          "https://api.jikan.moe/v4/characters?q=eren"
        );

        if (!response.ok) {
          throw new Error("Error al obtener los datos");
        }

        const data = await response.json();
        setCharacters(data.data);
      } catch (error) {
        console.error("Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCharacters();
  }, []);

  return (
  <div className="container">
    
    <div className="header">
      <h1 className="titulo-normal">Personajes (Jikan)</h1>
      <h1 className="titulo-gotico">JiNeR FaBiaN VaSqUeZ</h1>
    </div>

    {loading ? (
      <p>Cargando personajes...</p>
    ) : (
      <div className="card-container">
        {characters.map((character) => (
          <div className="card" key={character.mal_id}>
            <img
              src={character.images.jpg.image_url}
              alt={character.name}
            />
            <h3>{character.name}</h3>
          </div>
        ))}
      </div>
    )}
  </div>
);
}

export default App;
