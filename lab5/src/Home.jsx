import { Container, Carousel, Row, Col, Image } from "react-bootstrap";
import slide1 from "./assets/slide1.jpg";
import slide2 from "./assets/slide2.jpg";
import slide3 from "./assets/slide3.jpg";
import menu1 from "./assets/menu-01.jpg";
import menu2 from "./assets/menu-02.jpg";
import menu3 from "./assets/menu-03.jpg";
import menu4 from "./assets/menu-04.jpg";
import menu5 from "./assets/menu-05.jpg";
import menu6 from "./assets/menu-06.jpg";
export default function Home() {
  return (
    <Container fluid className="p-0">
      {/* Dùng để chia slide  */}
      <Carousel indicators={true} pause="hover">
        <Carousel.Item>
          <img className="d-block w-100" src={slide1} alt="Banner 1" />
        </Carousel.Item>

        <Carousel.Item>
          <img className="d-block w-100" src={slide2} alt="Banner 2" />
        </Carousel.Item>

        <Carousel.Item>
          <img className="d-block w-100" src={slide3} alt="Banner 3" />
        </Carousel.Item>
      </Carousel>

      <Container fluid>
        <Row>
          <Col md={2} xs={4} className="d-flex justify-content-center mb-3">
            <Image src={menu1} roundedCircle />
          </Col>
          <Col md={2} xs={4} className=" d-flex justify-content-center mb-3  ">
            <Image src={menu2} roundedCircle />
          </Col>
          <Col md={2} xs={4} className=" d-flex justify-content-center mb-3  ">
            <Image src={menu3} roundedCircle />
          </Col>
          <Col md={2} xs={4} className=" d-flex justify-content-center mb-3  ">
            <Image src={menu4} roundedCircle />
          </Col>
          <Col md={2} xs={4} className=" d-flex justify-content-center mb-3  ">
            <Image src={menu5} roundedCircle />
          </Col>
          <Col md={2} xs={4} className=" d-flex justify-content-center mb-3  ">
            <Image src={menu6} roundedCircle />
          </Col>
        </Row>
      </Container>
      <h1 className="text-danger">This is Home Page</h1>
    </Container>
  );
}
