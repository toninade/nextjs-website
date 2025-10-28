import Image from "next/image";
import Button from "../components/button/Button";
import styles from "./contact.module.css";

const Contact = () => {
  return (
    <section className={styles.container}>
      <h1 className={styles.title}>Let's Keep in Touch</h1>

      <section className={styles.content}>
        <section className={styles.imgContainer}>
          <Image
            src="/contact.png"
            alt="contact"
            fill={true}
            className={styles.imge}
          />
        </section>
        <form className={styles.form}>
          <input className={styles.input} type="text" placeholder="name" />
          <input className={styles.input} type="email" placeholder="email" />
          <textarea
            className={styles.textarea}
            placeholder="massage"
            cols="30"
            rows="10"
          ></textarea>
          <Button url="#" text="Send" />
        </form>
      </section>
    </section>
  );
};

export default Contact;
