import React, { useState } from 'react'
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

function Login() {
  
  const[username,setusername] = useState("")
  const[password,setpassword] = useState("")

  const handlesubmit = (e) =>{

    console.log(username)
    console.log(password)
  }

  return (
    <Form className="w-25 mx-auto mt-5 border py-3 px-3" onSubmit={handlesubmit}>
      <Form.Group className="mb-3" controlId="usernameFormGroup">
        <h3 className='text-center'>Login Form</h3>
        {/* <Form.Label>Username</Form.Label> */}
        <Form.Control type="text" onChange={(e) => setusername(e.target.value)}  value={username} placeholder="Enter username" />
        
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicPassword">
        {/* <Form.Label>Password</Form.Label> */}
        <Form.Control type="password" onChange={(e) => setpassword(e.target.value)} value={password} placeholder="Password" />
      </Form.Group>
      <Form.Group className="mb-3" controlId="formBasicCheckbox">
        {/* <Form.Check type="checkbox" label="Check me out" /> */}
      </Form.Group>
      <div className='text-center'>
      <Button variant="dark" type="submit">
        login
      </Button>
      </div>
    </Form>
    
  )
}

export default Login