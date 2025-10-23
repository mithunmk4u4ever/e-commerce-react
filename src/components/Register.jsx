import React, { useContext, useState } from 'react'
import { myContext } from './context'
import { useNavigate } from 'react-router-dom'

function Register() {
  const {user,setUser}=useContext(myContext)
const [formData,setFormData]=useState({
  name:"",
  email:"",
  password:""
})
const navigate=useNavigate()

function handleChange(e){
  const {name,value}=e.target
  setFormData({
    ...formData,
    [name]:value
  })
}


function emailExists(){
  return user.some(u=>u.email===formData.email)
}



function handleRegister(){
  if(emailExists()){
    return alert("Email already registered")
  }
  const userData={name:formData.name,email:formData.email,password:formData.password}
  setUser([...user,userData])
  alert("Registration successful")
  navigate("/login")
}

console.log("user",user)
  return (
    <div>
      <input type="text" value={formData.name} name="name" placeholder='name' onChange={handleChange}/>
      <input type="text" value={formData.email} name="email" placeholder='email' onChange={handleChange}/>
      <input type="password" value={formData.password} name="password" placeholder='password' onChange={handleChange}/>
      <button onClick={handleRegister}>Register</button>
    </div>
  )
}

export default Register