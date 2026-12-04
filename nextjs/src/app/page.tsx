import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.intro}>
          <h1>Next.js on Rebasable</h1>
          <p>
            Edit <code className={styles.code}>src/app/page.tsx</code> and push. Rebasable rebuilds and
            switches traffic to the new version once <code className={styles.code}>/healthz</code> answers.
          </p>
        </div>
        <div className={styles.ctas}>
          <a className={styles.primary} href="https://rebasable.com/docs" target="_blank" rel="noopener noreferrer">
            Rebasable docs
          </a>
          <a className={styles.secondary} href="https://nextjs.org/docs" target="_blank" rel="noopener noreferrer">
            Next.js docs
          </a>
        </div>
      </main>
    </div>
  );
}
