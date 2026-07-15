import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";

function Section2() {
  return (
    <>
      <section className="about_section">
        <Container>
          <Row>
            <Col lg={{ span: 8, offset: 2 }} className="text-center">
              <h2>
                The burger tastes better when you eat it with your family and
                friends
              </h2>

              <p>
                Porta semper lacus cursus, fringilla primis ultrice a ligula
                risus auctor, tempus feugiat dolor lacinia cubilia orci congue
                metus integer primis.
              </p>

              <Link to="/" className="btn order_now btn_red">
                Explore Full Menu
              </Link>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="about_wrapper">
        <Container>
          <Row className="justify-content-md-center">
            {/* Add your content here */}
          </Row>
        </Container>
      </section>
    </>
  );
}

export default Section2;