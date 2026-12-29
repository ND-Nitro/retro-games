import type { Game } from "../types/Game";
import { GameImage } from "./GameImage";

interface GameCardProps {
  game: Game;
}

export function GameCard({ game }: GameCardProps) {
  return (
    <article>
      <GameImage
        key={game.image.url}
        src={game.image.url}
        alt={game.image.alt || ""}
      />
      <h2>{game.name}</h2>

      <p>Released: {game.released}</p>

      <p>{game.genre.join(", ")} </p>
    </article>
  );
}
