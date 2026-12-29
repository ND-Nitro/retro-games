import { useGames } from "../hooks/useGames";
import { GameGrid } from "../components/GameGrid";

export function HomePage() {
  const { games, loading, error } = useGames();

  if (loading) {
    return <p role="status">Loading games...</p>;
  }

  if (error) {
    return <p role="alert">{error}</p>;
  }

  return (
    <main>
      <h1>Retro Games</h1>
      <GameGrid games={games} />
    </main>
  );
}
