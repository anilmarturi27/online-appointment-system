const express =require("express")
const mongoose = require("mongoose")
const Logusers = require("./model")
const bodyparser = require("body-parser")
const cors = require("cors")
var axios = require('axios')
// const fast2sms = require('fast-two-sms')
const qs = require('qs')
const { Message } = require("nexmo")

// const client = require('twilio')(process.env.AccountSID,process.env.AuthToken)

const app = express()

require('dotenv').config()

app.use(bodyparser.urlencoded({extended:false}))
app.use(bodyparser.json())
app.use(cors({origin : "*"}))


mongoose.connect("mongodb+srv://aniani:aniani@cluster0.l9p8zqy.mongodb.net/?retryWrites=true&w=majority").then(
    console.log("db connected...")
)


app.post("/onlineappointment",async(req,res)=>{
    try{
        const{firstname,lastname,email,city,address,phno,time}=req.body
        let exist= await Logusers.findOne({email})
        if(exist){
            res.send("email address is already registered")
        }
        // let existph= await Logusers.findOne({phno})
        // if(existph){
        //     res.send("apointment is already scheduled")
        // }
        else{
        let newuser = new Logusers({
            firstname,lastname,email,city,address,phno,
        })
        // console.log(newuser)
        await newuser.save()
        var data = qs.stringify({
            'username': process.env.USER_NAME,
            'key': process.env.API_KEY,
            'method': 'http',
            'to': '+91' + req.body.phno,
            'message': 'Hello ' + req.body.firstname + ',your appointment at ANILs HOSPITAL SERVICES is scheduled successfully,date and time will be scheduled soon. '+' https://maps.app.goo.gl/XacBuMHEh9w4UrG9A',
            // console.log(Message)
            'senderid': 'mycompany'
    //    res.send("sent successfully")
       
     });
    var config = {
        method: 'post',
        url: 'https://api-mapper.clicksend.com/http/v2/send.php',
        headers: { 
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        data : data
      };
    //   console.log(data)
      axios(config)
           .then(function () {
        //      console.log(JSON.stringify(response.data));
     console.log("Your appointment scheduled successfully")
          })
      res.send("Your appointment scheduled successfully")
}
   }
    
catch(error){
        console.log(error)

}

})

app.listen(5000,()=>{
    console.log("server is running...") 
})