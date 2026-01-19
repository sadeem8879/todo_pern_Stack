import React, { useState, useEffect } from 'react'
import Table from 'react-bootstrap/Table';
import { Container, Row, Col } from 'react-bootstrap';
import axios from 'axios';
import Edit from "../edit/edit.jsx"

const list = () => {
    const [tudo, setTudo] = useState([])

    useEffect(() => {
        const getTudo = async (id) => {
            try {
                const response = await axios.get("http://localhost:8080/tudo/")
                // console.log(jsonData)
                setTudo(response.data.data)
            } catch (error) {
                console.log(error.message)
            }
        }
        getTudo()
    }, [])

    // useEffect(()=>{
        const deleteTudo=async(id)=>{
            try {
                const response=await  axios.delete(`http://localhost:8080/tudo/${id}`)
                if(response.status===200){
                    setTudo(tudo.filter(item=>item.id !==id))
                }
            console.log(response.data.data)
            } catch (error) {
                console.log(error.message)
                
            }
        }
        // deleteTudo()
    // })
    const handleSave = (updatedItem) => {
        setTudo(tudo.map((item) =>
            item.id === updatedItem.id ? { ...item, description: updatedItem.description } : item
        ));
    };
    
    
    console.log(tudo)
    return (

        <>
            <Container>
                <Row>
                    <Col >
                        <Table >
                            <thead>
                                <tr>
                                    <th>Sr.no</th>
                                    <th>Description</th>
                                    <th>Edit</th>
                                    <th className='ps-3'>Delete</th>
                                </tr>
                            </thead>
                            <tbody>

                                {tudo.length > 0 ? (//we have to return something on map otherwise its
                                //  showa err thats why we use ternary operator
                                    tudo.map((item, index) => {
                                        return (
                                            <tr key={item.id}>
                                                <td>{index + 1}</td>
                                                <td>{item.description}</td>
                                                <td><Edit tudo={item} onUpdate={handleSave}/></td>
                                                <td><button className='btn btn-danger' onClick={()=>deleteTudo(item.id)}>  Delete</button></td>
                                            </tr>
                                        )
                                    })
                                ) : (
                                    <tr>
                                        <td colSpan="4" className="text-center">No data available</td>
                                    </tr>
                                )}
                            </tbody>
                        </Table>
                    </Col>
                </Row>
            </Container>
        </>
    )
}

export default list