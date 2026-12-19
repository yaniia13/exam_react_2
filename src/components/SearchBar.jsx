import { useState } from "react"

export default function SearchBar({onSearch}){
    const [name, setName] = useState('');

    function submit(event) {
        event.preventDefault();
        onSearch(name);
    }

    return(
        <form onSubmit={submit}>
            <label htmlFor="character-search">Пошук за ім’ям</label>
            <input
                id="character-search"
                type="search"
                placeholder="Введіть ім’я"
                value={name}
                onChange={(event) => setName(event.target.value)}
            />
            <button type="submit">Знайти</button>
        </form>
    )
}