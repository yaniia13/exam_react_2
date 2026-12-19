import { formatStatus } from '../utils/formatStatus';

export function CharacterCard({ character }) {

    return (
        <div className="Card">
            <img src={character.image} alt="" />
            <h2>{character.name}</h2>
            <p>{formatStatus(character.status?.toLowerCase())}</p>
            <p>{character.species}</p>
        </div>
    )
}