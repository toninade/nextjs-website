import Image from "next/image";
import styles from "./page.module.css";
import Hero from "./../../public/hero.png";
import Button from "./components/button/Button";

export default function Home() {
  return (
    <section className={styles.homeContainer}>
      <section className={styles.item}>
        <h1 className={styles.title}>
          Better design for your digital products.
        </h1>
        <p className={styles.txt}>
          Turning your Idea into Reality. We bring together the teams from the
          global tech industry.
        </p>
        <Button url="/portfolio" text="See Our Works" />
      </section>
      <section className={styles.item}>
        <Image className={styles.img} src={Hero} alt="hero home page" />
      </section>
    </section>
  );
}
