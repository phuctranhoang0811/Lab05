// import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { Col, Container, Row } from "react-bootstrap";
import Rounter from "./Rounter";
function App() {
  return (
    <>
      <Container fluid>
        {/* Rounter */}
        <Row>
          <Rounter />
        </Row>
        {/* Home */}
        <Row>
          <Col></Col>
          {/* About */}
        </Row>
        {/* New */}
        <Row></Row>
        {/* Quizz */}
        <Row></Row>
        {/* Contact */}
      </Container>
    </>
  );
}

export default App;
