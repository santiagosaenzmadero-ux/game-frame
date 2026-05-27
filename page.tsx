import Navbar from '../components/Navbar'
import Hero from '../components/hero'
import GameCard from '../components/GameCard'
import { games } from '../data/games'

export default function Home() {
  return (
    <main>
      <Navbar />

      <Hero />

      <section className="p-10">
        <h2 className="text-4xl font-bold mb-10">
          Juegos destacados
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {games.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </section>
    </main>
  )
}