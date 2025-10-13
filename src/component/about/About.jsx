import React from "react";
import styles from "./About.module.css";

import { LuBike } from "react-icons/lu";
import { MdHealthAndSafety } from "react-icons/md";
import { LiaDumbbellSolid } from "react-icons/lia";
import { FaHeartbeat } from "react-icons/fa";

export default function About() {
  return (
    <section className={`${styles.choseusSection} spad`} id="about">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className={styles.sectionTitle}>
              <span>Why chose us?</span>
              <h2>PUSH YOUR LIMITS FORWARD</h2>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-3 col-sm-6">
            <div className={styles.csItem}>
              <span className="flaticon-034-stationary-bike">
                <LuBike size={30} className={styles.icon} />
              </span>
              <h4>Modern equipment</h4>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut dolore facilisis.
              </p>
            </div>
          </div>
          <div className="col-lg-3 col-sm-6">
            <div className={styles.csItem}>
              <span className="flaticon-033-juice">
                <MdHealthAndSafety size={30} className={styles.icon} />
              </span>
              <h4>Healthy nutrition plan</h4>
              <p>
                Quis ipsum suspendisse ultrices gravida. Risus commodo viverra
                maecenas accumsan lacus vel facilisis.
              </p>
            </div>
          </div>
          <div className="col-lg-3 col-sm-6">
            <div className={styles.csItem}>
              <span className="flaticon-002-dumbell">
                <LiaDumbbellSolid size={30} className={styles.icon} />
              </span>
              <h4>Proffesponal training plan</h4>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut dolore facilisis.
              </p>
            </div>
          </div>
          <div className="col-lg-3 col-sm-6">
            <div className={styles.csItem}>
              <span className="flaticon-014-heart-beat">
                <FaHeartbeat size={30} className={styles.icon} />
              </span>
              <h4>Unique to your needs</h4>
              <p>
                Quis ipsum suspendisse ultrices gravida. Risus commodo viverra
                maecenas accumsan lacus vel facilisis.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
