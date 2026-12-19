import { CharacterCard } from "./CharacterCard";

export default function CharacterList({ characters }) {
    return (
        <div className="character-grid">
            {
                characters.map((character) => {
                    return (
                        <CharacterCard key={character.id} character={character} />
                    )
                })
            }
        </div>
    )
}