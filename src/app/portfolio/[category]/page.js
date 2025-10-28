import Button from "@/app/components/button/Button";
import styles from "./cat.module.css";
import { items } from "./data";
import Image from "next/image";
import { notFound } from "next/navigation";

const getData = (item) => {
  const data = items[item];

  if (data) {
    return data;
  }
  return notFound();
};

const Category = ({ params }) => {
  const subTitle = params.category;
  const data = getData(subTitle);

  return (
    <section className={styles.container}>
      <section className={styles.titleContainer}>
        <h1 className={styles.title}>Our works</h1>
        <h2 className={styles.SubTitle}>{subTitle}</h2>
      </section>
      <section className={styles.contact}>
        {data.map((ele) => (
          <section key={ele.id} className={styles.item}>
            <section className={styles.text}>
              <h1 className={styles.titleSection}>{ele.title}</h1>
              <p className={styles.pSection}>{ele.desc}</p>
              <Button url="#" text="See More" />
            </section>
            <section className={styles.imgContainer}>
              <Image
                className={styles.image}
                src={ele.image}
                fill={true}
                alt=""
              />
            </section>
          </section>
        ))}
      </section>
    </section>
  );
};

export default Category;
