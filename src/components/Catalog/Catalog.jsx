import BookCard from "../BookCard/BookCard.jsx";
import styles from "./Catalog.module.css";

export default function Catalog() {
    return (
        <section className={styles.catalog}>
            <div className={styles.numbers}>
                <span>1-12 из </span>
                <span>1000 книг</span>
            </div>
            <div className={styles.books}>
                <BookCard></BookCard>
                <BookCard></BookCard>
                <BookCard></BookCard>
                <BookCard></BookCard>
                <BookCard></BookCard>
                <BookCard></BookCard>
                <BookCard></BookCard>
                <BookCard></BookCard>
                <BookCard></BookCard>
                <BookCard></BookCard>
                <BookCard></BookCard>
                <BookCard></BookCard>
            </div>
        </section>
    )
}