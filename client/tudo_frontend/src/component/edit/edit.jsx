    import React from 'react'
    import { useState } from 'react';
    import Button from 'react-bootstrap/Button';
    import Form from 'react-bootstrap/Form';
    import Modal from 'react-bootstrap/Modal';
    import axios from 'axios';
    const Edit = ({tudo,onUpdate}) => {
        const [show, setShow] = useState(false);
        const handleClose = () => setShow(false);
        const handleShow = () => setShow(true);

// Update the todo on the backend
const handleSave = async () => {
    if (onUpdate) {
        try {
            // Sending updated data to the backend
            const response = await axios.put(`http://localhost:8080/tudo/${tudo.id}`, { description });

            if (response.status === 200 || response.status === 201) {
                // After successful update, call onUpdate to update the local state
                onUpdate({ ...tudo, description });
                handleClose();
            } else {
                console.error('Failed to update the todo.');
            }
        } catch (error) {
            console.error('Error updating todo:', error);
        }
    } else {
        console.error("onUpdate function is not defined");
    }
};

        const [description,setdescription]=useState(tudo.description)
    return (
    <>
    <Button variant="primary" onClick={handleShow}>
            Edit
        </Button>

        <Modal show={show} id={tudo.id} onHide={handleClose}>
            <Modal.Header closeButton>
            <Modal.Title>Edit</Modal.Title>
            </Modal.Header>
            <Modal.Body>
            <Form>
                <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                <Form.Label>Modified Text</Form.Label>
                <Form.Control
                    type="text"
                    placeholder="Enter Text"
                    value={description}
                    onChange={(e)=> setdescription(e.target.value)}
                    autoFocus
                />
                </Form.Group>
            </Form>
            </Modal.Body>
            <Modal.Footer>
            <Button  className='btn btn-warning' onClick={handleSave}>
                Save
            </Button>
            <Button  className='btn btn-danger'  onClick={handleClose}>
                Close
            </Button>
            </Modal.Footer>
        </Modal>
    </>
    )
    }

    export default Edit