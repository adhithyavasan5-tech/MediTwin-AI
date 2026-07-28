import { useEffect, useState } from "react";

import {
    collection,
    addDoc,
    getDocs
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

import {
    useNavigate
} from "react-router-dom";



function Consultation(){


const [patients,setPatients] = useState([]);

const [selectedPatient,setSelectedPatient] = useState("");

const [doctor,setDoctor] = useState("");

const [diagnosis,setDiagnosis] = useState("");

const [symptoms,setSymptoms] = useState("");

const [medicine,setMedicine] = useState("");

const [notes,setNotes] = useState("");

const navigate = useNavigate();




// Load Patients

useEffect(()=>{


getDocs(
collection(db,"patients")
)

.then(snapshot=>{


const data = snapshot.docs.map(
(doc)=>({

id:doc.id,
...doc.data()

})
);


setPatients(data);


});





onAuthStateChanged(
auth,
(user)=>{


if(!user){

navigate("/doctor-login");

return;

}


setDoctor(user.email);


}

);



},[navigate]);







// Save Medical Record


const saveRecord = async()=>{


if(
!selectedPatient ||
!diagnosis ||
!medicine
){

toast.warning(
"Fill required fields"
);

return;

}



const patientData =
patients.find(
(p)=>p.id===selectedPatient
);




const record = {


patientId:selectedPatient,


patientName:
patientData.name,


doctor,


diagnosis,


symptoms,


medicine,


notes,


date:
new Date()
.toLocaleDateString(),


createdAt:new Date()


};




await addDoc(

collection(
db,
"medicalHistory"
),

record

);



toast.success(
"Medical record saved"
);




setDiagnosis("");

setSymptoms("");

setMedicine("");

setNotes("");



};







return(


<div className="
min-h-screen
bg-gradient-to-br
from-sky-50
to-emerald-50
p-6
">


<div className="
max-w-5xl
mx-auto
">



<h1 className="
text-4xl
font-bold
text-sky-700
">

🩺 Doctor Consultation

</h1>


<p className="
text-gray-500
mt-2
">

Create patient medical record

</p>








<div className="
bg-white
rounded-3xl
shadow-lg
p-8
mt-8
">



<h2 className="
text-xl
font-bold
">

Patient Details

</h2>




<select

className="
border
rounded-xl
p-3
w-full
mt-5
"

value={selectedPatient}

onChange={
(e)=>setSelectedPatient(e.target.value)
}

>


<option value="">

Select Patient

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







<input

className="
border
rounded-xl
p-3
w-full
mt-5
"

placeholder="Diagnosis"

value={diagnosis}

onChange={
(e)=>setDiagnosis(e.target.value)
}

/>







<input

className="
border
rounded-xl
p-3
w-full
mt-5
"

placeholder="Symptoms"

value={symptoms}

onChange={
(e)=>setSymptoms(e.target.value)
}

/>







<input

className="
border
rounded-xl
p-3
w-full
mt-5
"

placeholder="Medicine"

value={medicine}

onChange={
(e)=>setMedicine(e.target.value)
}

/>







<textarea

className="
border
rounded-xl
p-3
w-full
mt-5
"

placeholder="Doctor Notes"

value={notes}

onChange={
(e)=>setNotes(e.target.value)
}

/>







<button

onClick={saveRecord}

className="
mt-6
bg-sky-600
text-white
px-6
py-3
rounded-xl
"

>

Save Medical Record

</button>



</div>






</div>


</div>


);


}


export default Consultation;