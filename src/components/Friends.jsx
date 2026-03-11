import React from "react";
import styles from "./Friends.module.css";
import friend from "../friends.json";

export default function Friends() {
  return (
    <ul className={styles.friend_list}>
      <li className={styles.item}>
        <span className={styles.status}>{friend[0].isOnline}</span>

        <img
          className={styles.avatar}
          src={friend[0].avatar}
          alt="User avatar"
          width="48"
        />
        <p className={styles.name}>{friend[0].name}</p>
        <div className={styles.online}>Online</div>
      </li>
      <li className={styles.item}>
        <span className={styles.status}>{friend[1].isOnline}</span>
        <img
          className={styles.avatar}
          src={friend[1].avatar}
          alt="User avatar"
          width="48"
        />
        <p className={styles.name}>{friend[1].name}</p>
      </li>
      <li className={styles.item}>
        <span className={styles.status}>{friend[2].isOnline}</span>
        <img
          className={styles.avatar}
          src={friend[2].avatar}
          alt="User avatar"
          width="48"
        />
        <p className={styles.name}>{friend[2].name}</p>
        <div className={styles.online}>Online</div>
      </li>
      <li className={styles.item}>
        <span className={styles.status}>{friend[3].isOnline}</span>

        <img
          className={styles.avatar}
          src={friend[3].avatar}
          alt="User avatar"
          width="48"
        />
        <p className={styles.name}>{friend[3].name}</p>
        <div className={styles.online}>Online</div>
      </li>
      <li className={styles.item}>
        <span className={styles.status}>{friend[4].isOnline}</span>
        <img
          className={styles.avatar}
          src={friend[4].avatar}
          alt="User avatar"
          width="48"
        />
        <p className={styles.name}>{friend[4].name}</p>
      </li>
    </ul>
  );
}
