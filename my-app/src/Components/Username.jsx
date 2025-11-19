import React from 'react'
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';



function Username() {
  return (
    <>
    <Container xs={12} sm={12} md={12} lg={12} xl={12} className='mt-5'>
      <Row>
        <Col> 
        <InputGroup className="mb-3">
        <InputGroup.Text id="basic-addon1"><i class="bi bi-envelope-at-fill"></i></InputGroup.Text>
         <FloatingLabel
        controlId="floatingInput"
        label="Email address"

      >
        <Form.Control type="email" placeholder="name@example.com" />
      </FloatingLabel>
      </InputGroup></Col>
      </Row>
      <Row>
        <Col> <InputGroup className="mb-3">
        <InputGroup.Text id="basic-addon1"><i class="bi bi-key-fill"></i></InputGroup.Text>
         <FloatingLabel
        controlId="floatingInput"
        label="Password"

      >
        <Form.Control type="password" placeholder="password" />
      </FloatingLabel>
      </InputGroup></Col>
      </Row>
    </Container>

    </>
   
  )
}

export default Username