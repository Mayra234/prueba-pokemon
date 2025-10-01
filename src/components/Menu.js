"use client"
import { useState } from "react";
import "./index.css"

export const Menu = ({types, onSelectType })=>{
  
    return(
        <nav className="dropdwon">
            <button className="dropdwon-button" >
               Pokemons
            </button>
            <div className="dropdwon-menu">
                {types.map((type) => (
                <button
                    key={type}
                    type="button"
                    onClick={() => onSelectType(type)}>
                    {type}
                </button>
                ))}
            </div>
        </nav>
    )
}