import { useEffect, useState } from "react";

import {
    collection,
    addDoc,
    query,
    where,
    onSnapshot,
    deleteDoc,
    doc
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



function MedicalHistory(){


const [patientId,setPatientId]=useState("");

const [history,setHistory]=useState([]);



const [disease,setDisease]=useState("");

const [allergy,setAllergy]=useState("");

const [medicine,setMedicine]=useState("");

const [surgery,setSurgery]=useState("");

const [notes,setNotes]=useState("");






// Authentication + Load History

useEffect(()=>{


const unsubscribeAuth = 

onAuthStateChanged(

auth,

(user)=>{


if(!user)
return;


setPatientId(user.uid);




const q = query(

collection(db,"medicalHistory"),

where(
"patientId",
"==",
user.uid
)

);



const unsubscribeHistory = 

onSnapshot(

q,

(snapshot)=>{


const data = snapshot.docs.map(item=>(

{

id:item.id,

...item.data()

}

));


setHistory(data);



}


);



return ()=>unsubscribeHistory();



}

);



return ()=>unsubscribeAuth();



},[]);









// Add Medical Record

const addHistory = async()=>{


if(
!disease &&
!allergy &&
!medicine &&
!surgery
){


toast.warning(
"Add medical information"
);


return;


}




await addDoc(

collection(db,"medicalHistory"),

{


patientId,


disease,

allergy,

medicine,

surgery,

notes,


date:new Date().toLocaleDateString()


}

);



toast.success(
"Medical History Added"
);



setDisease("");

setAllergy("");

setMedicine("");

setSurgery("");

setNotes("");



};









// Delete Record


const deleteHistory = async(id)=>{


await deleteDoc(

doc(
db,
"medicalHistory",
id
)

);


toast.success(
"History Deleted"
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
max-w-6xl
mx-auto
">






<h1 className="
text-4xl
font-bold
text-blue-700
">

🩺 Medical History

</h1>


<p className="
text-gray-500
mt-2
">

Maintain your complete health records

</p>









{/* Add Form */}


<div className="
bg-white
rounded-3xl
shadow-lg
p-6
mt-8
">


<h2 className="
text-xl
font-bold
">

Add Medical Record

</h2>





<div className="
grid
md:grid-cols-2
gap-4
mt-5
">



<input

placeholder="Disease"

value={disease}

onChange={(e)=>setDisease(e.target.value)}

className="
border
rounded-xl
p-3
"

/>




<input

placeholder="Allergy"

value={allergy}

onChange={(e)=>setAllergy(e.target.value)}

className="
border
rounded-xl
p-3
"

/>






<input

placeholder="Current Medicine"

value={medicine}

onChange={(e)=>setMedicine(e.target.value)}

className="
border
rounded-xl
p-3
"

/>







<input

placeholder="Past Surgery"

value={surgery}

onChange={(e)=>setSurgery(e.target.value)}

className="
border
rounded-xl
p-3
"

/>







<textarea

placeholder="Doctor Notes"

value={notes}

onChange={(e)=>setNotes(e.target.value)}

className="
border
rounded-xl
p-3
md:col-span-2
"

/>




</div>





<button

onClick={addHistory}

className="
mt-5
bg-green-600
hover:bg-green-700
text-white
px-6
py-3
rounded-xl
"

>

➕ Add Record

</button>



</div>









{/* History Timeline */}



<div className="
bg-white
rounded-3xl
shadow-lg
p-6
mt-8
">


<h2 className="
text-2xl
font-bold
text-blue-700
">

📋 Health Timeline

</h2>







{

history.length===0 ?


<p className="
text-gray-500
mt-5
">

No medical records found

</p>



:

history.map((item)=>(



<div

key={item.id}

className="
border
rounded-2xl
p-5
mt-5
hover:shadow
transition
"

>


<h3 className="
text-xl
font-bold
">

📅 {item.date}

</h3>



<p className="mt-3">

🦠 Disease:
{item.disease || "-"}

</p>



<p>

⚠️ Allergy:
{item.allergy || "-"}

</p>




<p>

💊 Medicine:
{item.medicine || "-"}

</p>




<p>

🏥 Surgery:
{item.surgery || "-"}

</p>




<p>

📝 Notes:
{item.notes || "-"}

</p>





<button

onClick={()=>deleteHistory(item.id)}

className="
mt-4
bg-red-500
text-white
px-4
py-2
rounded-lg
"

>

Delete

</button>




</div>



))


}




</div>







</div>


</div>


);


}


export default MedicalHistory;