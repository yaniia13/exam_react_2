

export default function Pagination({ cur_page, all_pages, onPrevious, onNext }) {

    return (
        <div>
            <button disabled={cur_page === 1} onClick={onPrevious}>Назад</button>
            <p>{cur_page}/{all_pages}</p>
            <button disabled={cur_page === all_pages} onClick={onNext}>Вперед</button>
        </div>
    )

}