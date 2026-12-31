import BookMagazine from "../BookMagazine/BookMagazine.jsx";
import BookName from "../BookName/BookName.jsx";
import styles from "./BookCard.module.css";

export default function BookCard() {
    return (
        <div className={styles.book}>
            <BookMagazine></BookMagazine>
            <BookName></BookName>
        </div>
    )
}