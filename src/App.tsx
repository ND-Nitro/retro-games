import { useGames } from "./hooks/useGames";

function App() {
  const { games, loading, error } = useGames();

  if (loading) {
    return <p>Loading games...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <main>
      <h1>Retro Games</h1>

      <p>Total games: {games.length}</p>

      {games.map((game) => (
        <div key={game.id}>
          <h2>{game.name}</h2>
          <p>{game.released}</p>
        </div>
      ))}
    </main>
  );
}

export default App;
