import styles from "./Contact.module.css";

import { FaMapMarkerAlt, FaEnvelope } from "react-icons/fa";
import { FaMobileScreenButton } from "react-icons/fa6";

export default function Contact() {
  return (
    <div className={styles.gettouchSection} id="contact">
      <div className="container">
        <div className="row">
          <div className="col-md-4">
            <div className={styles.gtText}>
              <FaMapMarkerAlt size={25} className={styles.icon} />
              <p>
                333 Middle Winchendon Rd, Rindge,
                <br /> NH 03461
              </p>
            </div>
          </div>
          <div className="col-md-4">
            <div className={styles.gtText}>
              <FaMobileScreenButton size={25} className={styles.icon} />

              <ul>
                <li>125-711-811</li>
                <li>125-668-886</li>
              </ul>
            </div>
          </div>
          <div className="col-md-4">
            <div className={`${styles.gtText} ${styles.email}`}>
              <FaEnvelope size={25} className={styles.icon} />
              <p>Support.gymcenter@gmail.com</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
