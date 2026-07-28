import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import emailjs from "@emailjs/browser";
import {
 collection,
 getDocs,
 addDoc,
 doc,
 getDoc,
 query,
 where,
 setDoc
} from "firebase/firestore";
import {
 onAuthStateChanged
} from "firebase/auth";

import { db, auth } from "../firebase";
import { generateToken } from "../utils/tokenGenerator";
import { toast } from "react-toastify";


const getNextToken = async(selectedDate)=>{


  const q = query(

    collection(db,"appointments"),

    where(
      "date",
      "==",
      selectedDate
    )

  );


  const snapshot = await getDocs(q);


  return snapshot.size + 1;


};


function BookAppointment(){



const [doctors,setDoctors]=useState([]);

const [doctor,setDoctor]=useState("");

const [date,setDate]=useState("");

const [user,setUser]=useState(null);

const navigate=useNavigate();




// Auth

useEffect(()=>{


onAuthStateChanged(
auth,
(currentUser)=>{


if(currentUser){

setUser(currentUser);

}
else{

navigate("/patient-login");

}


});


},[navigate]);






// Load Doctors


useEffect(()=>{


const fetchDoctors=async()=>{


const snap=await getDocs(
collection(db,"doctors")
);


const data=snap.docs.map(doc=>({

id:doc.id,
...doc.data()

}));


setDoctors(data);


};


fetchDoctors();


},[]);






// Book Appointment


const bookAppointment=async()=>{


if(!doctor || !date){

toast.error(
"Select doctor and date"
);

return;

}



const selectedDoctor =
doctors.find(
d=>d.id===doctor
);




// Token

const tokenNumber =
await getNextToken(date);

const token =
generateToken(tokenNumber);


await addDoc(

collection(db,"appointments"),

{

patientId:user.uid,

patientName:
user.displayName || user.email,

doctorId:
selectedDoctor.id,

doctor:
selectedDoctor.name,

date,

token,

tokenNumber,

status:"Pending",

createdAt:new Date()

}

);


// Update Queue

await setDoc(

doc(
db,
"hospitalQueue",
"mainQueue"
),

{

nextToken:
tokenNumber + 1,

waitingPatients:
tokenNumber,

averageConsultationTime:5

},

{
merge:true
}

);
// Get Patient Phone From Firestore

const patientSnap = await getDoc(
    doc(db,"patients",user.uid)
);


const patientData = patientSnap.data();


const phone =
patientData.phone;



// WhatsApp Notification

try {


await fetch(
"http://localhost:5000/send-whatsapp",
{

method:"POST",

headers:{
"Content-Type":"application/json"
},


body:JSON.stringify({

phone,

patientName:
patientData.name,


doctor:
selectedDoctor.name,


date,


time:"10:30 AM",


token


})


});


console.log(
"WhatsApp sent successfully"
);


}

catch(error){

console.log(
"WhatsApp Error",
error
);

}

// Send Email Notification

await emailjs.send(

"service_lnt2gju",

"template_lo9uvrm",

{

patient_name:
user.displayName || "Patient",


email:
user.email,


doctor_name:
selectedDoctor.name,


appointment_date:
date,


appointment_time:
"10:00 AM",


token:
token,


status:
"Pending"

},

"jSJpdGBYHnvRoYp1z"

);



toast.success(
"Appointment Booked 🎉"
);



navigate(
"/patient-dashboard"
);



};





return(


<div className="
min-h-screen
bg-gradient-to-br
from-blue-50
to-emerald-50
p-6
">


<div className="
max-w-xl
mx-auto
bg-white
rounded-3xl
shadow-xl
p-8
">



<h1 className="
text-3xl
font-bold
text-blue-700
text-center
">

📅 Book Appointment

</h1>



<p className="
text-gray-500
text-center
mt-2
">

Choose your doctor and appointment date

</p>





<div className="mt-8">


<label className="font-semibold">

Select Doctor

</label>


<select

value={doctor}

onChange={
e=>setDoctor(e.target.value)
}

className="
w-full
border
p-3
rounded-xl
mt-2
"


>


<option>

Choose Doctor

</option>


{

doctors.map(d=>(


<option

key={d.id}

value={d.id}

>

{d.name} - {d.specialization}

</option>


))


}


</select>




<label className="
font-semibold
block
mt-5
">

Appointment Date

</label>



<input

type="date"

value={date}

onChange={
e=>setDate(e.target.value)
}

className="
w-full
border
p-3
rounded-xl
mt-2
"

/>





<button

onClick={bookAppointment}

className="
mt-8
w-full
bg-blue-600
text-white
py-3
rounded-xl
hover:bg-blue-700
"

>

Confirm Appointment

</button>



</div>



</div>


</div>


);


}


export default BookAppointment;