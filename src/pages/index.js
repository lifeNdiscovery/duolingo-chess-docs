
import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import styles from './index.module.css';

function Home() {
  return (
    <Layout
      title="Learn Chess"
      description="A beginner-friendly chess learning guide"
    >
      <main className={styles.hero}>
        <div className="container">
          <h1>Learn Chess Step by Step</h1>
          <p className={styles.subtitle}>
            A beginner-friendly guide to understanding the game of chess.
          </p>

          <Link
            className="button button--primary button--lg"
            to="/docs/introduction"
          >
            Explore the User Guide
          </Link>
        </div>
      </main>

      <section className={styles.sections}>
        <div className="container">
          <div className="row">
            <div className="col col--4">
              <h2>Getting Started</h2>
              <p>
                Begin your chess learning journey and understand the basics.
              </p>
              <Link to="/docs/Getting-Started/overview">
                Start learning →
              </Link>
            </div>

            <div className="col col--4">
              <h2>Fundamentals</h2>
              <p>
                Learn about the chessboard, pieces, movements, and rules.
              </p>
              <Link to="/docs/Fundamentals/chessboard">
                Explore fundamentals →
              </Link>
            </div>

            <div className="col col--4">
              <h2>Troubleshooting</h2>
              <p>
                Find answers to common questions and learning challenges.
              </p>
              <Link to="/docs/Troubleshooting/common-issues">
                Find answers →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default Home;