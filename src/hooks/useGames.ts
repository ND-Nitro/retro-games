import { useEffect, useState } from "react";
import { getGames } from "../api/games";
import type { Game } from "../types/Game";

export function useGames() {
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function fetchGames() {
      try {
        const data = await getGames();
        if (active) {
          setGames(data);
        }
      } catch {
        if (active) {
          setError("Unable to fetch games. Please try again.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void fetchGames();

    return () => {
      active = false;
    };
  }, []);

  return { games, loading, error };
}
