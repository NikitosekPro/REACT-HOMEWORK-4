import React from "react";
import data from "../data.json";
import styles from "./Statistics.module.css";

export default function Statistics() {
  return (
    <section className={styles.statistics}>
      <h2 className={styles.title}>Upload stats</h2>

      <ul className={styles.stat_list}>
        <li className={styles.item}>
          <span className={styles.label}>.docx</span>
          <span className={styles.percentage}>{data[0].percentage}%</span>
        </li>
        <li className={styles.item}>
          <span className={styles.label}>.mp3</span>
          <span className={styles.percentage}>{data[2].percentage}%</span>
        </li>
        <li className={styles.item}>
          <span className={styles.label}>.pdf</span>
          <span className={styles.percentage}>{data[1].percentage}%</span>
        </li>
        <li className={styles.item}>
          <span className={styles.label}>.mp4 </span>
          <span className={styles.percentage}>{data[3].percentage}%</span>
        </li>
        <li className={styles.item}>
          <span className={styles.label}>.psd </span>
          <span className={styles.percentage}>{data[4].percentage}%</span>
        </li>
      </ul>
    </section>
  );
}
