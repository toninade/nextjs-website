import Image from "next/image";
import { blogData } from "./data";
import styles from "./blog.module.css";
import Link from "next/link";
import { notFound } from "next/navigation";

async function getdata() {
  const response = await fetch(`https://jsonplaceholder.typicode.com/posts`, {
    cache: "no-cache",
  });
  const data = await response.json();

  if (data) {
    return data;
  } else {
    return notFound();
  }
}

const Blog = async () => {
  const datafetch = await getdata();
  return (
    // <section className={styles.container}>
    //   {blogData.map((item) => (
    //     <section key={item.id} className={styles.contant}>
    //       <section className={styles.imgContainer}>
    //         <Link href={`/blog/${item.id}`}>
    //           <Image
    //             className={styles.imge}
    //             src={item.img}
    //             fill={true}
    //             alt=""
    //           />
    //         </Link>
    //       </section>
    //       <section className={styles.text}>
    //         <h1 className={styles.title}>{item.title}</h1>
    //         <p className={styles.prag}>{item.text}</p>
    //       </section>
    //     </section>
    //   ))}
    // </section>

    <section className={styles.container}>
      {datafetch.map((item) => (
        <section key={item.id} className={styles.contant}>
          <section className={styles.imgContainer}>
            <Link href={`/blog/${item.id}`}>
              <Image
                className={styles.imge}
                src="/blog-1.jpg"
                fill={true}
                alt=""
              />
            </Link>
          </section>
          <section className={styles.text}>
            <h1 className={styles.title}>{item.title}</h1>
            <p className={styles.prag}>{item.body}</p>
          </section>
        </section>
      ))}
    </section>
  );
};

export default Blog;
