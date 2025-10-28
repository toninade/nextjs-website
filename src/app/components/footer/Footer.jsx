import Image from "next/image";
import styles from "./footer.module.css";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <section className={styles.sectionOne}>@2025 All rights saved</section>
      <section className={styles.sectionTwo}>
        <Image src="/1.png" width={15} height={15} alt="img footer faccebook" />
        <Image src="/2.png" width={15} height={15} alt="img footer instagram" />
        <Image src="/3.png" width={15} height={15} alt="img footer twitter" />
        <Image src="/4.png" width={15} height={15} alt="img footer youtube" />
      </section>
    </footer>
  );
};

export default Footer;
