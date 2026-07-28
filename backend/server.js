const express = require("express");
const cors = require("cors");
const twilio = require("twilio");
require("dotenv").config();


const app = express();


app.use(cors());
app.use(express.json());



// Twilio Client

const client = twilio(
    process.env.TWILIO_ACCOUNT_SID,
    process.env.TWILIO_AUTH_TOKEN
);




// Test Route

app.get("/", (req,res)=>{

    res.send(
        "MediTwin AI Backend Running 🚀"
    );

});


// WhatsApp API

app.post("/send-whatsapp", async(req,res)=>{


    const {
        phone,
        patientName,
        doctor,
        date,
        time,
        token
    } = req.body;


    try{


       const {
  phone,
  patientName,
  doctor,
  date,
  time,
  token,
  qrUrl
} = req.body;

const message = await client.messages.create({
  from: process.env.TWILIO_WHATSAPP_FROM,

  to: `whatsapp:${phone.replace(/\s/g, "")}`,

  body: `🏥 MediTwin AI Hospital

Hello ${patientName} 👋

Your appointment is confirmed ✅

👨‍⚕️ Doctor: ${doctor}

📅 Date: ${date}

⏰ Time: ${time}

🎫 Token: ${token}

📲 Scan the attached QR Code to view your booking.

Thank you ❤️`,

  mediaUrl: [qrUrl]
});



        res.json({

            success:true,

            sid:message.sid

        });


    }

    catch(error){


        console.log(error);


        res.status(500).json({

            success:false,

            error:error.message

        });


    }


});      



      


app.listen(5000,()=>{

console.log(
"MediTwin AI Backend running on port 5000 🚀"
);

});