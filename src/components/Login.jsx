import React, { useContext, useState } from 'react'
import { myContext } from './context'
import { useNavigate } from 'react-router-dom'

function Login() {
  const {user,setUser,login,setLogin}=useContext(myContext)
  const [formData,setFormData]=useState({email:"",password:""})


  const navigate=useNavigate()

  function handleChange(e){
    const {name,value}=e.target
    setFormData({
      ...formData,
      [name]:value
    })
  }

  function handleLogin(){
    const loggedUser=user.find(u=>u.email===formData.email && u.password===formData.password)
    if(!loggedUser){
      return alert("Invalid credentials")
    }
    alert(`Welcome back, ${loggedUser.name}`)
    navigate("/")
setLogin(true)
  }
  return (
    <div>
      <input type="text" name='email' value={formData.email} onChange={handleChange} placeholder='email'/>
      <input type="text" name='password' value={formData.password} onChange={handleChange} placeholder='password'/>
      <button onClick={handleLogin}>Login</button>
    </div>
  )
}

export default Login