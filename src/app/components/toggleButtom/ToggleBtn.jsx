"use client";

import { useContextApp } from "../../../../context/MainContext";
import styles from "./toggle.module.css";

const ToggleBtn = () => {
  const { toggle, mode } = useContextApp();

  const them = "dark";
  return (
    <div className={styles.container} onClick={toggle}>
      <div className={styles.icon}>🌙</div>
      <div className={styles.icon}>🔆</div>
      <div
        className={styles.boll}
        style={mode == "dark" ? { right: "2px" } : { left: "2px" }}
      ></div>
    </div>
  );
};

export default ToggleBtn;
