import React, { useState } from 'react'
import "./home.css"
import { Container, Row, Col } from "react-bootstrap"
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import axios from "axios"
const home = () => {
  const [description, setdescription] = useState("")

  const onSubmitForm = async e => {
    e.preventDefault();
    if (!description.trim()) {
      console.log('pls enter a string ')
      return
    }
    try {
      const response = await axios.post("http://localhost:8080/tudo/", { description })

      if (response.status === 200 || response.status === 201) {
        console.log('tudo added successfully')
        setdescription("")
        window.location="/"
      }

      else {
        console.log('failed to add')
      }
    } catch (error) {
      console.log(error.message)
    }
  }
  return (
    <>
      <Container>
        <Row>
          <Col lg={12} sm={12} md={12} className='mt-5 pt-5 text-center'>
            <h1>
              Pern Todo List
            </h1>
          </Col>
        </Row>
      </Container>
      <Container>
        <Row>
          <Col>
            <form onSubmit={onSubmitForm}>
              <InputGroup className="mb-3">
                <Form.Control
                  placeholder="Enter Text"
                  aria-label="Recipient's username"
                  aria-describedby="basic-addon2"
                  value={description}  // Bind the value to the state
                  onChange={(e) => setdescription(e.target.value)}
                />
                <Button variant="outline-secondary" type="submit" className=' add-btn' id="button-addon2">
                  Button
                </Button>
              </InputGroup>
            </form>
          </Col>
        </Row>
      </Container>

    </>
  )
}

export default home
