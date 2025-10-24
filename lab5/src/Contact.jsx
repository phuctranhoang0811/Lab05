import {
  Container,
  Form,
  Row,
  Col,
  Button,
  FormGroup,
  FormLabel,
  InputGroup,
} from "react-bootstrap";
import { useState } from "react";
export default function Contact() {
  const [validated, setValidated] = useState("false");
  const handleSubmit = (e) => {
    // lấy trong phần tử form
    const form = e.currentTarget;
    // form.checkValidity nếu trường nào bị bỏ trống thì là false
    if (form.checkValidity() === false) {
      e.preventDefault();
      e.stopPropagation();
    }
    setValidated(true);
    console.log(inputs);
  };

  // Dùng cho input form
  const [inputs, setInputs] = useState({
    firstname: "",
    lastname: "",
  });
  const handleChange = (e) => {
    const name = e.target.name;
    const value = e.target.valye;
    setInputs((prevs) => {
      return { ...prevs, [name]: value };
    });
  };

  return (
    <Form noValidate validated={validated} onSubmit={handleSubmit}>
      <Container>
        {/* Row hàng đầu tiên */}
        <Row>
          {/* Form của FirstName */}
          <Col md={4}>
            <Form.Group>
              <Form.Label>First Name</Form.Label>
              <Form.Control
                required
                type="text"
                placeholder="Enter Your Name"
                name="firstname"
                // value={inputs.firstname}
                onChange={handleChange}
              ></Form.Control>
              <Form.Control.Feedback>Looks good</Form.Control.Feedback>
            </Form.Group>
          </Col>
          {/*Form của LastName */}
          <Col md={4}>
            <FormGroup>
              <Form.Label>LastName</Form.Label>
              <Form.Control
                required
                name="lastname"
                // value={inputs.lastname}
                type="text"
                onChange={handleChange}
                placeholder="Enter your LastName"
              ></Form.Control>
              <Form.Control.Feedback>Looks good</Form.Control.Feedback>
            </FormGroup>
          </Col>
          {/* Form của Username */}
          <Col md={4}>
            <FormGroup>
              <FormLabel>Username</FormLabel>
              <InputGroup hasValidation>
                <InputGroup.Text id="inputGroupPrepend">@</InputGroup.Text>
                <Form.Control
                  type="text"
                  placeholder="Username"
                  aria-describedby="inputGroupPrepend"
                  required
                />
                <Form.Control.Feedback type="invalid">
                  Please choose a username.
                </Form.Control.Feedback>
              </InputGroup>
            </FormGroup>
          </Col>
        </Row>

        {/* </Form>  hàng thứ 2 */}
        <Row className="mb-3">
          <Form.Group as={Col} md="6" controlId="validationCustom03">
            <Form.Label>City</Form.Label>
            <Form.Control type="text" placeholder="City" required />
            <Form.Control.Feedback type="invalid">
              Please provide a valid city.
            </Form.Control.Feedback>
          </Form.Group>
          <Form.Group as={Col} md="3" controlId="validationCustom04">
            <Form.Label>State</Form.Label>
            <Form.Control type="text" placeholder="State" required />
            <Form.Control.Feedback type="invalid">
              Please provide a valid state.
            </Form.Control.Feedback>
          </Form.Group>
          <Form.Group as={Col} md="3" controlId="validationCustom05">
            <Form.Label>Zip</Form.Label>
            <Form.Control type="text" placeholder="Zip" required />
            <Form.Control.Feedback type="invalid">
              Please provide a valid zip.
            </Form.Control.Feedback>
          </Form.Group>
        </Row>
        <Button type="submit">Submit form</Button>
      </Container>
    </Form>
  );
}
