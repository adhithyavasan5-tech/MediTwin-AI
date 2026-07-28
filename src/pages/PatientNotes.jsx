import { useEffect, useState } from "react";

import {
  collection,
  query,
  where,
  onSnapshot
} from "firebase/firestore";

import {
  onAuthStateChanged
} from "firebase/auth";

import {
  auth,
  db
} from "../firebase";



function PatientNotes(){


const [notes,setNotes] = useState([]);

const [patientId,setPatientId] = useState("");





useEffect(()=>{


const unsubscribeAuth =

onAuthStateChanged(

auth,

(user)=>{


if(!user)
return;



setPatientId(user.uid);



const q = query(

collection(db,"doctorNotes"),

where(
"patientId",
"==",
user.uid
)

);



const unsubscribeNotes =

onSnapshot(

q,

(snapshot)=>{


const data = snapshot.docs.map(doc=>({


id:doc.id,

...doc.data()


}));


setNotes(data);



}

);



return ()=>unsubscribeNotes();



}

);



return ()=>unsubscribeAuth();



},[]);









return(


<div className="
min-h-screen
bg-gradient-to-br
from-blue-50
to-emerald-50
p-6
">


<div className="
max-w-5xl
mx-auto
">



<div className="
bg-white
rounded-3xl
shadow-lg
p-8
">


<h1 className="
text-3xl
font-bold
text-blue-700
">

📝 Doctor Medical Notes

</h1>


<p className="
text-gray-500
mt-2
">

Your doctor diagnosis and treatment details

</p>







{

notes.length===0 ?


<div className="
mt-8
text-gray-500
">

No doctor notes available

</div>


:



notes.map((note)=>(



<div

key={note.id}

className="
border
rounded-2xl
p-6
mt-6
bg-blue-50
"


>


<h2 className="
text-xl
font-bold
text-blue-700
">

👨‍⚕️ Doctor

</h2>


<p className="mt-2">

{note.doctor}

</p>






<h3 className="
font-bold
mt-5
">

🩺 Diagnosis

</h3>


<p>

{note.diagnosis}

</p>








<h3 className="
font-bold
mt-5
">

💊 Prescription

</h3>


<p>

{note.prescription}

</p>








<h3 className="
font-bold
mt-5
">

📌 Advice

</h3>


<p>

{note.advice || "-"}

</p>





</div>



))


}



</div>


</div>


</div>


);


}


export default PatientNotes;