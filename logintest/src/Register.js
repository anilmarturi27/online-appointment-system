import React from 'react'
import { useState } from 'react'
import axios from 'axios'



const Register = () => {
  // const[Time,setTime]=useState(570)
    const[data,setdata]=useState({
        firstname :"",
        lastname :"",
        email :"",
        city:"",
        address:"",
        phno:"",
})




const{firstname,lastname,email,city,address,phno} = data


const onchange = e =>{
    setdata({...data,[e.target.name]:e.target.value})
}

// console.log(time)

const onsub = e=>{
    e.preventDefault()
    axios.post("http://localhost:5000/onlineappointment",data).then(res=>alert(res.data))
    // console.log(data)
    setdata({
        username :"",
        email :"",
        password:"",
        confirmpassword:"",
        phno:""
})
}


  return (
    <div className='pk'>
    <center>
    <div className='ak'  >
      <center
      
      class="spanbod border border-success"
      
      >
        <div className='kumar'>
        <h3>
          ONLINE APPOINTMENT SERVICE


          </h3>
        <form onSubmit={onsub}>
          <input type="text" name="firstname" placeholder='Patient firstname' value={firstname} onChange={onchange}/><br/><br/>
          <input type="text" name="lastname" placeholder='Patient lastname' value={lastname} onChange={onchange}/><br/><br/>
          <input type="email" name="email" placeholder='email' value={email} onChange={onchange}/><br/><br/>
          <input type="text" name="city" placeholder='city' value={city} onChange={onchange}/><br/><br/>
          <input type="text" name="address" placeholder='Present address' value={address} onChange={onchange}/><br/><br/>
          <input type="text" name="phno" placeholder='Patient phno' value={phno} onChange={onchange}/><br/><br/>
          <input type="button" value="submit" onClick ={onsub}/>

        </form>
        </div>
      </center>
    </div>
    </center>
    </div>
  )
}


export default Register;