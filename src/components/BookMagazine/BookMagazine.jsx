import styles from './BookMagazine.module.css';

export default function BookMagazine() {
    return (
        <div className={styles.bookWrapper}>
            <div className={styles.bookMagazine}>
                <div>
                    <span className={styles.bookMagazineAuthor}>Михаил Булгаков</span>
                </div>
                <div className={styles.line}></div>
                <div className={styles.bookMagazineNameWrapper}>
                    <span className={`${styles.bookMagazineName} ${styles.bookMagazineNameOptimal}`}>Невероятные приключения итальянцев в России</span>
                    {/*если название длинное - убираем букву, порог - 35 символов*/}
                    {/*<span className={styles.bookMagazineAlpha}>M</span>*/}
                </div>
                <div className={styles.line}></div>
                <div>
                    <span className={styles.bookMagazineDate}>1967</span>
                </div>
            </div>
        </div>
    )
}