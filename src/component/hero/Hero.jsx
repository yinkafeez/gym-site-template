import styles from "./Hero.module.css";
import { Carousel, Container, Row, Col } from "react-bootstrap";

import heroImg from "../../img/hero/hero-1.jpg";
import heroImg2 from "../../img/hero/hero-2.jpg";

export default function Hero() {
  return (
    <section className={styles.heroSection} id="hero">
      <Carousel indicators={false}>
        <Carousel.Item
          className={styles.hsItem}
          style={{ backgroundImage: `url(${heroImg})` }}
        >
          <Container>
            <Row>
              <Col lg={{ span: 6, offset: 6 }}>
                <div className={styles.hiText}>
                  <span>Shape your body</span>
                  <h1>
                    Work <strong>Harder,</strong> Get Stronger
                  </h1>
                  <a href="#" className={styles.primaryBtn}>
                    Become a Member
                  </a>
                </div>
              </Col>
            </Row>
          </Container>
        </Carousel.Item>

        <Carousel.Item
          className={styles.hsItem}
          style={{ backgroundImage: `url(${heroImg2})` }}
        >
          <Container>
            <Row>
              <Col lg={{ span: 6, offset: 6 }}>
                <div className={styles.hiText}>
                  <span>Shape your body</span>
                  <h1>
                    Be <strong>strong</strong> traning hard
                  </h1>
                  <a href="#" className={styles.primaryBtn}>
                    Get info
                  </a>
                </div>
              </Col>
            </Row>
          </Container>
        </Carousel.Item>
      </Carousel>
    </section>
  );
}
