import { useEffect, useState } from "react";

import {
    collection,
    addDoc,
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


import {
    toast
} from "react-toastify";



function PatientMedicalHistory(){


const [user,setUser]=useState(null);


const [history,setHistory]=useState([]);



const [disease,setDisease]=useState("");

const [treatment,setTreatment]=useState("");

const [allergy,setAllergy]=useState("");

const [bloodGroup,setBloodGroup]=useState("");







// Auth + Load History

useEffect(()=>{


onAuthStateChanged(
auth,
(user)=>{


if(user){

setUser(user);



const q=query(

collection(db,"medicalHistory"),

where(
"patientId",
"==",
user.uid
)

);



onSnapshot(q,(snapshot)=>{


const data =
snapshot.docs.map(doc=>({

id:doc.id,

...doc.data()

}));


setHistory(data);



});


}



});


},[]);








// Add Medical Record


const addHistory=async()=>{


if(
!disease ||
!treatment
){

toast.warning(
"Fill required fields"
);

return;

}





await addDoc(

collection(db,"medicalHistory"),

{

patientId:user.uid,

disease,

treatment,

allergy,

bloodGroup,

date:new Date()

}

);




toast.success(
"Medical history added"
);



setDisease("");

setTreatment("");

setAllergy("");

setBloodGroup("");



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

🏥 Medical History

</h1>



<p className="
text-gray-500
mt-2
">

Patient Digital Health Records

</p>







{/* Add History */}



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

onChange={
(e)=>setDisease(e.target.value)
}

className="
border
rounded-xl
p-3
"

/>





<input

placeholder="Treatment"

value={treatment}

onChange={
(e)=>setTreatment(e.target.value)
}

className="
border
rounded-xl
p-3
"

/>






<input

placeholder="Allergy"

value={allergy}

onChange={
(e)=>setAllergy(e.target.value)
}

className="
border
rounded-xl
p-3
"

/>






<input

placeholder="Blood Group"

value={bloodGroup}

onChange={
(e)=>setBloodGroup(e.target.value)
}

className="
border
rounded-xl
p-3
"

/>





</div>





<button

onClick={addHistory}

className="
mt-5
bg-blue-600
text-white
px-6
py-3
rounded-xl
"

>

Save Record

</button>



</div>









{/* History List */}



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

📋 Previous Records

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
rounded-xl
p-5
mt-4
"


>


<p>
🩺 Disease :
{item.disease}
</p>



<p>
💊 Treatment :
{item.treatment}
</p>



<p>
⚠️ Allergy :
{item.allergy || "-"}
</p>



<p>
🩸 Blood Group :
{item.bloodGroup || "-"}
</p>



<p>
📅 Date :
{
item.date?.toDate
?
item.date.toDate().toLocaleDateString()
:
"-"
}

</p>



</div>



))


}



</div>






</div>


</div>


);


}


export default PatientMedicalHistory;