"use client";

import "./index.css"
import { useEffect, useState } from "react";
import { getPokemonByType } from "@/server";

const Loader = () => (
  <div>
    <div></div>
    <span>Cargando Pokemon...</span>
  </div>
);

export const PokemonTableContainer = ({ selectedType }) => {
  const [pokemonList, setPokemonList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!selectedType) return;
    const fetchData = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const res = await getPokemonByType(selectedType);
        setPokemonList(res.pokemon);
      } catch (error) {
        setError("Error al cargar los pokemons");
        setPokemonList([]);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [selectedType]);
  if (!selectedType) {
    return (
      <div>
        <p>Por favor, selecciona un tipo de pokemon del menu para empezar</p>
      </div>
    );
  }
  if (isLoading) {
    return <Loader />;
  }

  if (error) {
    return (
      <div>
        <p>Error de carga</p>
        <p>{error}</p>
      </div>
    );
  }
  return (
    <div>
      <h2>
        Pokemon de tipo: {selectedType} ({pokemonList.length})
      </h2>
      <div className="container-table">
        <table className="table">
          <thead className="head-table">
            <tr>
              <th className="file-head">#</th>
              <th className="file-head">Nombre</th>
              <th className="file-head">Ranura</th>
              <th className="file-head">API URL</th>
            </tr>
          </thead>
          <tbody className="body-table">
            {pokemonList.map((item, index) => (
              <tr key={item.pokemon.name}>
                <td className="file-data">{index + 1}</td>
                <td className="file-data">{item.pokemon.name}</td>
                <td className="file-data">{item.slot}</td>
                <td className="file-data">{item.pokemon.url}</td>
              </tr>
            ))}
          </tbody>
        </table>
    </div>
    </div>
  );
};