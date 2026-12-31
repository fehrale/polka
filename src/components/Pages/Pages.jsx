import styles from './Pages.module.css';

export default function Pages() {
    return (
        <nav className={styles.pages}>
            <button type="button" className={styles.row} aria-label="Предыдущая страница">
                <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
                    <path
                        d="M24.5 27L19.5 22L24.5 17"
                        stroke="#6E7873"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </button>

            <button type="button" className={`${styles.num} ${styles.active}`}>1</button>
            <button type="button" className={styles.num}>2</button>
            <button type="button" className={styles.num}>3</button>
            <button className={styles.num}>...</button>
            <button type="button" className={styles.num}>84</button>

            <button type="button" className={styles.row} aria-label="Следующая страница">
                <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
                    <path
                        d="M19.5 27L24.5 22L19.5 17"
                        stroke="#6E7873"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </button>
        </nav>
    );
}
