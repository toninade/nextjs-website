import Link from "next/link";
import styles from "./navbar.module.css";
import ToggleBtn from "../toggleButtom/ToggleBtn";

const Navbar = () => {
  return (
    <nav className={styles.navContainer}>
      <Link className={styles.logo} href="/">
        lamamia
      </Link>

      <ul className={styles.navlist}>
        <ToggleBtn />
        <li className={styles.navlink}>
          <Link href="/">Home</Link>
        </li>
        <li className={styles.navlink}>
          <Link href="/portfolio">Portfolio</Link>
        </li>
        <li className={styles.navlink}>
          <Link href="/blog">Blog</Link>
        </li>
        <li className={styles.navlink}>
          <Link href="/about">About</Link>
        </li>
        <li className={styles.navlink}>
          <Link href="/contact">Contact</Link>
        </li>
        <li className={styles.navlink}>
          <Link href="/dashboard">Dashboard</Link>
        </li>
        <button className={styles.logoout}>Log out</button>
      </ul>
    </nav>
  );
};

export default Navbar;
