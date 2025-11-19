import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import image1 from '../assets/image1.jpg';


function Mycard() {
  return (
     <Container>
      <Row>
        <Col xs={12} sm={12} md={6} lg={6} xl={4} className='mt-5'>
          <Card style={{ width: '100%' }}>
      <Card.Img variant="top" src= {image1} width={100} height={300}/>
      <Card.Body>
        <Card.Title>Card Title</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
        <Button variant="primary">Go somewhere</Button>
      </Card.Body>
    </Card>
    </Col>
    <Col xs={12} sm={12} md={6} lg={6} xl={4} className='mt-5'>
      <Card style={{ width: '100%' }}>
      <Card.Img variant="top" src= {image1} width={100} height={300}/>
      <Card.Body>
        <Card.Title>Card Title</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
        <Button variant="primary">Go somewhere</Button>
      </Card.Body>
    </Card>
    </Col>
    <Col xs={12} sm={12} md={6} lg={6} xl={4} className='mt-5'>
      <Card style={{ width: '100%' }}>
      <Card.Img variant="top" src= {image1} width={100} height={300} />
      <Card.Body>
        <Card.Title>Card Title</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
        <Button variant="primary">Go somewhere</Button>
      </Card.Body>
    </Card>
    </Col>
    <Col xs={12} sm={12} md={6} lg={6} xl={6} className='mt-5'>
      <Card style={{ width: '100%' }}>
      <Card.Img variant="top" src= {image1}  width={100} height={300}/>
      <Card.Body>
        <Card.Title>Card Title</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
        <Button variant="primary">Go somewhere</Button>
      </Card.Body>
    </Card>
    </Col>
    <Col xs={12} sm={12} md={12} lg={12} xl={6} className='mt-5'>
      <Card style={{ width: '100%' }}>
      <Card.Img variant="top" src= {image1} width={100} height={300}/>
      <Card.Body>
        <Card.Title>Card Title</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
        <Button variant="primary">Go somewhere</Button>
      </Card.Body>
    </Card>
    </Col>
      </Row>
    </Container>
  )
}

export default Mycard