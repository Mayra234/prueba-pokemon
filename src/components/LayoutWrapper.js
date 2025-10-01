"use client"
import { useState } from "react"
import { Menu } from "./Menu"
import { PokemonTableContainer } from "./pokemonTableContainer"
import "./index.css"

export const LayuotWrapper = ({initialTypes})=>{
    const [selectedType, setSelectedType] = useState(null)
    return(
      <div className="container">
        <div className="nav">
          <h1>Explorador Pokemon</h1>
          <Menu
            types={initialTypes}
            onSelectType={setSelectedType}
            selectedType={selectedType}
          />
        </div>
        <div className="content">
          <PokemonTableContainer selectedType={selectedType} />
        </div>
      </div>
    )
}