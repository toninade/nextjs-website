import styles from "./id.module.css";
import { blogData } from "../data";
import Image from "next/image";
import { notFound } from "next/navigation";

async function getdata(id) {
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${id}`,
    {
      cache: "no-cache",
    }
  );
  const data = await response.json();
  if (!response.ok) {
    return notFound();
  }
  return data;
}

const ID = async ({ params }) => {
  const data = await getdata(params.id);

  return (
    <>
      <section className={styles.container}>
        <section className={styles.contant}>
          <section className={styles.imgContainer}>
            <Image
              className={styles.imge}
              src="/blog-1.jpg"
              fill={true}
              alt=""
            />
          </section>
          <section className={styles.text}>
            <h1 className={styles.title}>{data.title}</h1>
            <p className={styles.prag}>{data.body}</p>
          </section>
        </section>
        <section className={styles.details}>
          <p>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Pariatur
            vel tenetur necessitatibus unde natus perspiciatis, amet cupiditate
            ducimus possimus, eaque ex autem id nobis eum dolorem. Neque eveniet
            fugiat tenetur Lorem ipsum dolor, sit amet consectetur adipisicing
            elit. Pariatur vel tenetur necessitatibus unde natus perspiciatis,
            amet cupiditate ducimus possimus, eaque ex autem id nobis eum
            dolorem. Neque eveniet fugiat tenetur Lorem ipsum dolor, sit amet
            consectetur adipisicing elit. Pariatur vel tenetur necessitatibus
            unde natus perspiciatis, amet cupiditate ducimus possimus, eaque ex
            autem id nobis eum dolorem. Neque eveniet fugiat tenetur
            <br />
            <br />
            <br />
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Pariatur
            vel tenetur necessitatibus unde natus perspiciatis, amet cupiditate
            ducimus possimus, eaque ex autem id nobis eum dolorem. Neque eveniet
            fugiat tenetur Lorem ipsum dolor, sit amet consectetur adipisicing
            elit. Pariatur vel tenetur necessitatibus unde natus perspiciatis,
            amet cupiditate ducimus
            <br />
            <br />
            <br />
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Pariatur
            vel tenetur necessitatibus unde natus perspiciatis, amet cupiditate
            ducimus possimus, eaque ex autem id nobis eum dolorem. Neque eveniet
            fugiat teneturLorem ipsum dolor, sit amet consectetur adipisicing
            elit. Pariatur vel tenetur necessitatibus unde natus perspiciatis,
            amet cupiditate ducimus possimus, eaque ex autem id nobis eum
            dolorem. Neque eveniet fugiat teneturLorem ipsum dolor, sit amet
            consectetur adipisicing elit. Pariatur vel tenetur necessitatibus
            unde natus perspiciatis, amet cupiditate ducimus possimus, eaque ex
            autem id nobis eum dolorem. Neque eveniet fugiat teneturLorem ipsum
            dolor, sit amet consectetur adipisicing elit. Pariatur vel tenetur
            necessitatibus unde natus perspiciatis, amet cupiditate ducimus
            possimus, eaque ex autem id nobis eum dolorem. Neque eveniet fugiat
            teneturLorem ipsum dolor, sit amet consectetur adipisicing elit.
            Pariatur vel tenetur necessitatibus unde natus perspiciatis, amet
            cupiditate ducimus possimus, eaque ex autem id nobis eum dolorem.
            Neque eveniet fugiat teneturLorem ipsum dolor, sit amet consectetur
            adipisicing elit. Pariatur vel tenetur necessitatibus unde natus
            perspiciatis, amet cupiditate ducimus possimus, eaque ex autem id
            nobis eum dolorem. Neque eveniet fugiat teneturLorem ipsum dolor,
            sit amet consectetur adipisicing elit. Pariatur vel tenetur
            necessitatibus unde natus perspiciatis, amet cupiditate ducimus
            possimus, eaque ex autem id nobis eum dolorem. Neque eveniet fugiat
            tenetur
          </p>
        </section>
      </section>
    </>
  );
};

export default ID;
