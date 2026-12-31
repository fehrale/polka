import iconBook from '../../assets/iconBook.png'
import styles from './Header.module.css'

export default function Header() {
    const navItems = ['Каталог', 'Избранное'];
    return (
        <section className={styles.header}>
            <div>
                <img className={styles.headerIcon} src={iconBook} alt="bookList-logo"/>
                <span className={styles.headerLogo}>Полка</span>
            </div>
            <nav className={styles.headerNav}>
                    {navItems.map((item, index) => (
                        <a key={index} className={item === 'Избранное' ? styles.wishlist : ''}>
                            {item === 'Избранное' ?
                                (<svg
                                    className={styles.bookmark}
                                    width="20"
                                    height="20"
                                    viewBox="0 0 16 20"
                                    fill="none"
                                >
                                    <path
                                        d="M2.5 1.5H13.5C14.0523 1.5 14.5 1.94772 14.5 2.5V18.0811C14.5 18.4748 14.0659 18.7145 13.7334 18.504L8.53342 15.2116C8.20728 15.0051 7.79272 15.0051 7.46658 15.2116L2.26658 18.504C1.93414 18.7145 1.5 18.4748 1.5 18.0811V2.5C1.5 1.94772 1.94772 1.5 2.5 1.5Z"
                                        stroke="#125748"
                                        strokeWidth="1"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>) : null}
                            {item}
                            {item === 'Избранное' ? <span className={styles.wishlistCount}>2</span> : null}
                        </a>
                    ))}
            </nav>
        </section>)
}