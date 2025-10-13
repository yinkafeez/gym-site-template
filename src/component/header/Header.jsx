import { useEffect, useState } from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import styles from "./Header.module.css";

import logo from "../../img/logo.png";

import { FiFacebook, FiInstagram, FiTwitter } from "react-icons/fi";
import { FaYoutube } from "react-icons/fa";

export default function Header() {
  const [activeSection, setActiveSection] = useState("hero");
  const [scrolled, setScrolled] = useState(false);
  const [isManualClick, setIsManualClick] = useState(false);

  // useEffect to handle scroll event and update the state
  // to add a class to the header when scrolled down
  //hande scroll
  // Updated useEffect to handle scroll event and manual clicks
  useEffect(() => {
    const handleScroll = () => {
      // Set scrolled state
      setScrolled(window.scrollY > 50);

      if (isManualClick) {
        return; // Exit if a manual click has been detected
      }

      // Determine the active section based on scroll position
      const sections = ["hero", "about", "classes", "pricing", "contact"];
      const current = sections.find((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          // This logic checks if the top of the section is near the top of the viewport
          return rect.top <= 150 && rect.bottom >= 150;
        }
        return false;
      });

      // Update active section state if it has changed
      if (current && current !== activeSection) {
        setActiveSection(current);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isManualClick, activeSection]); // Include dependencies

  // Function to handle smooth scrolling and set the active state
  function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
      // Set the active section immediately on click
      setActiveSection(sectionId);
      setIsManualClick(true); // Signal that a manual click occurred

      element.scrollIntoView({ behavior: "smooth" });

      // After scrolling is likely complete, reset the flag
      setTimeout(() => {
        setIsManualClick(false);
      }, 1000); // Adjust the timeout duration if needed
    }
  }

  return (
    <Navbar
      expand="lg"
      fixed="top"
      className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}
    >
      <Container>
        {/* Mobile: Logo on left, Toggle on right */}
        <div className="d-flex w-100 align-items-center justify-content-between d-lg-none">
          <a href="#hero" className="d-flex align-items-center">
            <img src={logo} height={70} width={100} alt="logo" />
          </a>
          <Navbar.Toggle
            aria-controls="basic-navbar-nav"
            className={styles.customToggler}
          />
        </div>

        {/* Desktop: Logo on left, Nav on right */}

        {/*
              The Navbar.Brand component automatically handles the logo and branding.
              It is hidden on mobile (d-none) and shown on desktop (d-lg-flex).
            */}
        <Navbar.Brand href="#hero" className="d-none d-lg-flex">
          <img src={logo} height={70} width={100} alt="logo" />
        </Navbar.Brand>

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="mx-auto">
            {/* This pushes the nav to the right */}
            <Nav.Link
              className={`${styles.navLink} ${
                activeSection === "hero" ? styles.active : ""
              }`}
              onClick={() => scrollToSection("hero")}
            >
              Home
            </Nav.Link>
            <Nav.Link
              className={`${styles.navLink} ${
                activeSection === "about" ? styles.active : ""
              }`}
              onClick={() => scrollToSection("about")}
            >
              About
            </Nav.Link>
            <Nav.Link
              className={`${styles.navLink} ${
                activeSection === "classes" ? styles.active : ""
              }`}
              onClick={() => scrollToSection("classes")}
            >
              Classes
            </Nav.Link>
            <Nav.Link
              className={`${styles.navLink} ${
                activeSection === "pricing" ? styles.active : ""
              }`}
              onClick={() => scrollToSection("pricing")}
            >
              Pricing
            </Nav.Link>
            <Nav.Link
              className={`${styles.navLink} ${
                activeSection === "contact" ? styles.active : ""
              }`}
              onClick={() => scrollToSection("contact")}
            >
              Contact
            </Nav.Link>
          </Nav>

          {/* <Nav> */}
          <div
            className={`d-flex align-items-center ms-auto ${styles.toSocial}`}
          >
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
          {/* </Nav> */}
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
