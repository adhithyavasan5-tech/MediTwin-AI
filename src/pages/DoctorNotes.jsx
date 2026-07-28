import { useEffect, useState } from "react";

import {
  collection,
  getDocs,
  addDoc,
  serverTimestamp
} from "firebase/firestore";

import {
  onAuthStateChanged
} from "firebase/auth";

import {
  auth,
  db
} from "../firebase";

import {
  toast
} from "react-toastify";



function DoctorNotes(){


const [patients,setPatients] = useState([]);

const [doctor,setDoctor] = useState("");

const [selectedPatient,setSelectedPatient] = useState("");

const [diagnosis,setDiagnosis] = useState("");

const [prescription,setPrescription] = useState("");

const [advice,setAdvice] = useState("");





// Get Doctor

useEffect(()=>{


const unsubscribe =

onAuthStateChanged(

auth,

(user)=>{

if(user){

setDoctor(user.email);

}

}

);


loadPatients();


return ()=>unsubscribe();



},[]);







// Load Patients

const loadPatients = async()=>{


const snap = await getDocs(

collection(db,"patients")

);



const data = snap.docs.map(doc=>({


id:doc.id,

...doc.data()


}));



setPatients(data);



};









// Save Notes

const saveNotes = async()=>{


if(
!selectedPatient ||
!diagnosis ||
!prescription
){

toast.warning(
"Fill all required fields"
);

return;

}



try{


await addDoc(

collection(db,"doctorNotes"),

{


patientId:selectedPatient,

doctor:doctor,

diagnosis:diagnosis,

prescription:prescription,

advice:advice,

createdAt:serverTimestamp()


}

);



toast.success(
"Doctor Notes Added Successfully"
);



setDiagnosis("");

setPrescription("");

setAdvice("");

setSelectedPatient("");



}

catch(error){


console.log(error);

toast.error(
"Failed to save notes"
);


}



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
max-w-4xl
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
text-purple-700
">

📝 Doctor Notes

</h1>


<p className="
text-gray-500
mt-2
">

Add patient diagnosis and treatment details

</p>








{/* Doctor */}

<div className="mt-6">


<label className="font-semibold">

Doctor

</label>


<input

value={doctor}

readOnly

className="
w-full
border
rounded-xl
p-3
mt-2
bg-gray-100
"

/>


</div>








{/* Patient Select */}


<div className="mt-5">


<label className="font-semibold">

Select Patient

</label>


<select

value={selectedPatient}

onChange={(e)=>
setSelectedPatient(e.target.value)
}

className="
w-full
border
rounded-xl
p-3
mt-2
"

>


<option>

Choose Patient

</option>



{

patients.map((p)=>(

<option

key={p.id}

value={p.id}

>

{p.name}

</option>

))

}


</select>


</div>









{/* Diagnosis */}


<textarea

placeholder="Diagnosis"

value={diagnosis}

onChange={(e)=>
setDiagnosis(e.target.value)
}

className="
w-full
border
rounded-xl
p-3
mt-5
"

rows="3"

/>








{/* Prescription */}


<textarea

placeholder="Prescription"

value={prescription}

onChange={(e)=>
setPrescription(e.target.value)
}

className="
w-full
border
rounded-xl
p-3
mt-5
"

rows="3"

/>









{/* Advice */}


<textarea

placeholder="Doctor Advice"

value={advice}

onChange={(e)=>
setAdvice(e.target.value)
}

className="
w-full
border
rounded-xl
p-3
mt-5
"

rows="3"

/>









<button

onClick={saveNotes}

className="
mt-6
w-full
bg-purple-600
hover:bg-purple-700
text-white
py-3
rounded-xl
font-semibold
"

>

💾 Save Notes

</button>






</div>


</div>


</div>


);


}


export default DoctorNotes;