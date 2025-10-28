import Image from "next/image";
import styles from "./portfolio.module.css";
import Link from "next/link";

const Portfolio = () => {
  return (
    <section className={styles.container}>
      <h1 className={styles.title}>Our Works</h1>
      <section className={styles.content}>
        <h2 className={styles.contentTitle}>Choose a gallery</h2>
        <section className={styles.gallery}>
          <section className={styles.galleryItem}>
            <Link href="/portfolio/illustrations">
              <Image
                className={styles.image}
                alt=""
                src="/illustration.png"
                fill={true}
              />
              <h3 className={styles.subTitle}>Illustrations</h3>
            </Link>
          </section>
          <section className={styles.galleryItem}>
            <Link href="/portfolio/websites">
              <Image
                className={styles.image}
                alt=""
                src="/websites.jpg"
                fill={true}
              />
              <h3 className={styles.subTitle}>Websites</h3>
            </Link>
          </section>
          <section className={styles.galleryItem}>
            <Link href="/portfolio/applications">
              <Image
                className={styles.image}
                alt=""
                src="/apps.jpg"
                fill={true}
              />
              <h3 className={styles.subTitle}>Applications</h3>
            </Link>
          </section>
        </section>
      </section>
    </section>
  );
};

export default Portfolio;
