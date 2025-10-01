"use client";


import { useEffect, useState } from "react";
import { getPokemonByType } from "@/server";

const Loader = () => (
  <div className="flex justify-center items-center p-8">
    <div className="w-8 h-8 border-4 border-t-4 border-t-indigo-500 border-gray-200 rounded-full animate-spin"></div>
    <span className="ml-3 text-indigo-600">Cargando Pokemon...</span>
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
      <div className="p-8 bg-white shadow-lg rounded-lg text-center text-gray-500">
        <p>Por favor, selecciona un tipo de pokemon del menu para empezar</p>
      </div>
    );
  }
  if (isLoading) {
    return <Loader />;
  }

  if (error) {
    return (
      <div className="p-8 bg-red-100 border-l-4 border-red-500 text-red-700 rounded-lg">
        <p className="font-bold">Error de carga</p>
        <p>{error}</p>
      </div>
    );
  }
  return (
    <div className="container">
      <h2>
        Pokemon de tipo: {selectedType} ({pokemonList.length})
      </h2>
      <div className="container">
      <table className="table">
        <thead className="head">
          <tr>
            <th className="file-head">#</th>
            <th className="file-head">Nombre</th>
            <th className="file-head">Ranura</th>
            <th className="file-head">API URL</th>
          </tr>
        </thead>
        <tbody className="body">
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