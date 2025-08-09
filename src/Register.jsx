import React from 'react'
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

function Register() {
  return (
    <Form className="w-25 mx-auto mt-5 border py-3 px-3">
      <Form.Group className="mb-3" controlId="usernameFormGroup">
        <h3 className='text-center'>Registration Form</h3>
        {/* <Form.Label>Username</Form.Label> */}
        <Form.Control type="text" placeholder="Enter username" />
        
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicPassword">
        {/* <Form.Label>Password</Form.Label> */}
        <Form.Control type="password" placeholder="Password" />
      </Form.Group>
      <Form.Group className="mb-3" controlId="formBasicCheckbox">
        {/* <Form.Check type="checkbox" label="Check me out" /> */}
      </Form.Group>
      <div className='text-center'>
      <Button variant="dark" type="submit">
        Submit
      </Button>
      </div>
    </Form>
   
  )
}

export default Register