import type { Game, GamesResponse, GameResponse } from "../types/Game";

const API_BASE_URL = "https://v2.api.noroff.dev";

export async function getGames(): Promise<Game[]> {
  const response = await fetch(`${API_BASE_URL}/old-games`);

  if (!response.ok) {
    throw new Error(`Failed to fetch games`);
  }

  const result: GamesResponse = await response.json();

  return result.data;
}

export async function getGameById(id: number): Promise<Game> {
  const response = await fetch(`${API_BASE_URL}/old-games/${id}`);

  if (!response.ok) {
    throw new Error(`Failed to fetch game`);
  }
  const result: GameResponse = await response.json();

  return result.data;
}
