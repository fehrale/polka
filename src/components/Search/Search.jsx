import styles from "./Search.module.css";
import search from '../../assets/search.png';

export default function Search() {
    return (
        <section className={styles.search}>
            <h1 className={styles.searchLogo}>Каталог книг</h1>
            <form className={styles.wrapper}>
                <div className={styles.searchWrapper}>
                    <img className={styles.searchIcon} src={search} alt="search icon"/>
                    <input className={styles.searchInput} type="text" placeholder="Название книги или автор"/>
                    <button type='reset' className={styles.closeIcon}>
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M15 5L5 15" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"
                                  stroke="#526662"/>
                            <path d="M5 5L15 15" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"
                                  stroke="#526662"/>
                        </svg>
                    </button>
                </div>
                <button className={styles.searchBtn}>Найти</button>
            </form>
        </section>
    )
}