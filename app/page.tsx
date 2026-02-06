import Link from "next/link";
import styles from "./page.module.css";

export default async function Home() {

  return (
    <main className={styles.main}>
      <Link href={'/product'}>ProductList 보기</Link>
    </main>
  );
}