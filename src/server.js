const API_URL = "https://pokeapi.co/api/v2/type"

export async function getPokemon() {
    const res = await fetch(API_URL)
    if(!res.ok) throw new Error("No se pudo consumir el API")
    return res.json()
}

export async function getPokemonByType(typeName) {
    const res = await fetch(`${API_URL}/${typeName}`)
    if(!res.ok) throw new Error("No se pudo consumir el API")
    return res.json()
}