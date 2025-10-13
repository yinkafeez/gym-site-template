import styles from "./Classes.module.css";

import class1 from "../../img/classes/class-1.jpg";
import class2 from "../../img/classes/class-2.jpg";
import class3 from "../../img/classes/class-3.jpg";
import class4 from "../../img/classes/class-4.jpg";
import class5 from "../../img/classes/class-5.jpg";
import barnerBg from "../../img/banner-bg.jpg";

import { FaChevronRight } from "react-icons/fa";

export default function Classes() {
  return (
    <>
      {/* Classes Section */}
      <section className={`${styles.classesSection} spad`} id="classes">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className={styles.sectionTitle}>
                <span>Our Classes</span>
                <h2>WHAT WE CAN OFFER</h2>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-4 col-md-6">
              <div className={styles.classItem}>
                <div className={styles.ciPic}>
                  <img src={class1} alt="" />
                </div>
                <div className={styles.ciText}>
                  <span>STRENGTH</span>
                  <h5>Weightlifting</h5>
                  <a href="#">
                    <FaChevronRight size={20} className={styles.icon} />
                  </a>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className={styles.classItem}>
                <div className={styles.ciPic}>
                  <img src={class2} alt="" />
                </div>
                <div className={styles.ciText}>
                  <span>Cardio</span>
                  <h5>Indoor cycling</h5>
                  <a href="#">
                    <FaChevronRight size={20} className={styles.icon} />
                  </a>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className={styles.classItem}>
                <div className={styles.ciPic}>
                  <img src={class3} alt="" />
                </div>
                <div className={styles.ciText}>
                  <span>STRENGTH</span>
                  <h5>Kettlebell power</h5>
                  <a href="#">
                    <FaChevronRight size={20} className={styles.icon} />
                  </a>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-md-6">
              <div className={styles.classItem}>
                <div className={styles.ciPic}>
                  <img src={class4} alt="" />
                </div>
                <div className={styles.ciText}>
                  <span>Cardio</span>
                  <h4>Indoor cycling</h4>
                  <a href="#">
                    <FaChevronRight size={20} className={styles.icon} />
                  </a>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className={styles.classItem}>
                <div className={styles.ciPic}>
                  <img src={class5} alt="" />
                </div>
                <div className={styles.ciText}>
                  <span>Training</span>
                  <h4>Boxing</h4>
                  <a href="#">
                    <FaChevronRight size={20} className={styles.icon} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/*  Banner Section */}
      <section
        className={`${styles.bannerSection} set-bg`}
        style={{ backgroundImage: `url(${barnerBg})` }}
      >
        <div className="container">
          <div className="row">
            <div className="col-lg-12 text-center">
              <div className={styles.bsText}>
                <h2>registration now to get more deals</h2>
                <div className={styles.btTips}>
                  Where health, beauty and fitness meet.
                </div>
                <a href="#" className={`${styles.primaryBtn} btn-normal`}>
                  Appointment
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
