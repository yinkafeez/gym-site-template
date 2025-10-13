import styles from "./Footer.module.css";
import logo from "../../img/logo.png";

import { FiFacebook, FiInstagram, FiTwitter } from "react-icons/fi";
import { FaYoutube, FaHeart } from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <section className={styles.footerSection}>
      <div className="container">
        <div className="row">
          <div className="col-lg-4">
            <div className={styles.fsAbout}>
              <div className={styles.faLogo}>
                <a href="#">
                  <img src={logo} alt="" />
                </a>
              </div>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore dolore magna aliqua endisse
                ultrices gravida lorem.
              </p>
              <div className={styles.faSocial}>
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                >
                  <FiFacebook size={24} className={styles.icon} />
                </a>
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                >
                  <FaYoutube size={24} className={styles.icon} />
                </a>
                <a href="#" className={styles.socialLink}>
                  <FiTwitter size={24} className={styles.icon} />
                </a>
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                >
                  <FiInstagram size={24} className={styles.icon} />
                </a>
              </div>
            </div>
          </div>
          <div className="col-lg-2 col-md-3 col-sm-6">
            <div className={styles.fsWidget}>
              <h4>Useful links</h4>
              <ul>
                <li>
                  <a href="#">About</a>
                </li>
                <li>
                  <a href="#">Blog</a>
                </li>
                <li>
                  <a href="#">Classes</a>
                </li>
                <li>
                  <a href="#">Contact</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-lg-2 col-md-3 col-sm-6">
            <div className={styles.fsWidget}>
              <h4>Support</h4>
              <ul>
                <li>
                  <a href="#">Login</a>
                </li>
                <li>
                  <a href="#">My account</a>
                </li>
                <li>
                  <a href="#">Subscribe</a>
                </li>
                <li>
                  <a href="#">Contact</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className={styles.fsWidget}>
              <h4>Tips & Guides</h4>
              <div className={styles.fwRecent}>
                <h6>
                  <a href="#">
                    Physical fitness may help prevent depression, anxiety
                  </a>
                </h6>
                <ul>
                  <li>3 min read</li>
                  <li>20 Comment</li>
                </ul>
              </div>
              <div className={styles.fwRecent}>
                <h6>
                  <a href="#">
                    Fitness: The best exercise to lose belly fat and tone up...
                  </a>
                </h6>
                <ul>
                  <li>3 min read</li>
                  <li>20 Comment</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-12 text-center">
            <div className={styles.copyrightText}>
              <p>
                Copyright &copy;{currentYear} All rights reserved | This
                template is made with
                <FaHeart size={20} className={`mx-1 ${styles.icon}`} /> by
                <a
                  href="https://colorlib.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mx-1"
                >
                  AbdulAfeez Adeyinka
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
