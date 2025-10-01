
import styles from "./page.module.css";
import { getPokemon } from "@/server";
import { LayuotWrapper } from "@/components/LayoutWrapper";

export default async function Home() {
let types = []
try {
  const data = await getPokemon()
  types = data.results.map((item)=> item.name)
} catch (error) {
  console.error("Error: ", error)
}
console.log(types)
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <LayuotWrapper initialTypes={types}/>
      </main>
    </div>
  );
}
