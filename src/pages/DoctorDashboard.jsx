import { useEffect, useState } from "react";
import {
  collection,
  query,
  where,
  onSnapshot,
  doc,
  getDoc,
  updateDoc,
  setDoc
} from "firebase/firestore";
import {
  onAuthStateChanged,
  signOut
} from "firebase/auth";

import {
  useNavigate
} from "react-router-dom";

import {
  toast
} from "react-toastify";


import {
  auth,
  db
} from "../firebase";



function DoctorDashboard(){


const [doctor,setDoctor]=useState(null);

const [appointments,setAppointments]=useState([]);
const [currentToken,setCurrentToken]=useState(1);
const navigate = useNavigate();





// ===============================
// AUTH + DATA LOAD
// ===============================

useEffect(()=>{

let unsubscribeAppointments;
let queueListener;
let unsubscribeAuth;


unsubscribeAuth = onAuthStateChanged(
auth,
async(user)=>{

if(!user){

navigate("/doctor-login");
return;

}


const doctorRef = doc(
db,
"doctors",
user.uid
);


const doctorSnap = await getDoc(doctorRef);



if(doctorSnap.exists()){

setDoctor(
doctorSnap.data()
);


const q = query(

collection(db,"appointments"),

where(
"doctor",
"==",
doctorSnap.data().name
)

);



unsubscribeAppointments = onSnapshot(
q,
(snapshot)=>{


const data = snapshot.docs.map(
(d)=>({

id:d.id,
...d.data()

})
);



data.sort(
(a,b)=>
a.tokenNumber - b.tokenNumber
);



setAppointments(data);


}

);

}



// Queue Listener


queueListener = onSnapshot(

doc(
db,
"hospitalQueue",
"mainQueue"
),

(snapshot)=>{


if(snapshot.exists()){


setCurrentToken(
snapshot.data().currentToken || 1
);


}


}

);


}

);



return()=>{


if(unsubscribeAuth)
unsubscribeAuth();


if(unsubscribeAppointments)
unsubscribeAppointments();


if(queueListener)
queueListener();


};


},[navigate]);







// ===============================
// STATUS UPDATE
// ===============================

const updateStatus =
async(id,status,tokenNumber)=>{


await updateDoc(

doc(
db,
"appointments",
id
),

{
status
}

);



if(status==="Completed"){


await setDoc(

doc(
db,
"hospitalQueue",
"mainQueue"
),

{

currentToken:
tokenNumber + 1

},

{
merge:true
}

);


}


toast.success(
`Patient ${status}`
);


};









// ===============================
// LOGOUT
// ===============================


const logout = async()=>{


await signOut(auth);


navigate(
"/doctor-login"
);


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
max-w-7xl
mx-auto
">





{/* Header */}


<div className="
bg-white
rounded-3xl
shadow-lg
p-6
flex
justify-between
items-center
">


<div>


<h1 className="
text-3xl
font-bold
text-sky-700
">

👨‍⚕️ Doctor Dashboard

</h1>


<p className="
text-gray-500
mt-2
">

MediTwin AI Smart Healthcare System

</p>


</div>



<button

onClick={logout}

className="
bg-red-500
text-white
px-5
py-3
rounded-xl
"

>

Logout

</button>



</div>









{/* Doctor Profile */}


<div className="
bg-white
rounded-3xl
shadow
p-6
mt-6
">


<h2 className="
text-xl
font-bold
">

Welcome Dr. {doctor?.name}

</h2>



<p className="
text-gray-500
">

{doctor?.specialization}

</p>



<p>

🏥 Department:
{doctor?.department}

</p>



</div>









{/* Stats */}


<div className="
grid
md:grid-cols-3
gap-6
mt-8
">



<div className="
bg-white
rounded-3xl
shadow
p-6
">


<h3>
Today's Patients
</h3>


<p className="
text-4xl
font-bold
text-sky-600
">

{appointments.length}

</p>


</div>






<div className="
bg-white
rounded-3xl
shadow
p-6
">


<h3>
Waiting
</h3>


<p className="
text-4xl
font-bold
text-orange-500
">

{
appointments.filter(
a=>a.status==="Pending"
).length
}

</p>


</div>






<div className="
bg-white
rounded-3xl
shadow
p-6
">


<h3>
Completed
</h3>


<p className="
text-4xl
font-bold
text-green-600
">

{
appointments.filter(
a=>a.status==="Completed"
).length
}

</p>


</div>



</div>









{/* Patient Queue */}


<div className="
bg-white
rounded-3xl
shadow-lg
mt-8
overflow-hidden
">


<h2 className="
text-2xl
font-bold
p-6
text-sky-700
">

🎫 Patient Queue

</h2>






{

appointments.length===0 ?


<p className="
p-6
text-gray-500
">

No patients today

</p>


:


appointments.map((a)=>(



<div

key={a.id}

className="
border-t
p-6
flex
justify-between
items-center
"


>



<div>



<h3 className="
text-xl
font-bold
">

{a.patientName}

</h3>



<p>

🎫 Token:
{a.token}

</p>



<p>

📅 {a.date}

</p>


<p>

⏰ {a.time}

</p>



<p>

📝 {a.reason}

</p>




<span className={`
inline-block
mt-3
px-3
py-1
rounded-full
text-white

${
a.status==="Completed"
?
"bg-blue-500"

:

a.status==="Approved"
?
"bg-green-500"

:

"bg-yellow-500"

}

`}>

{a.status}

</span>



</div>








<div className="
flex
flex-col
gap-3
">


<button

onClick={()=>
updateStatus(
a.id,
"Completed",
a.tokenNumber
)
}
className="
bg-green-500
text-white
px-4
py-2
rounded-lg
"

>

Start

</button>





<button

onClick={()=>
updateStatus(
a.id,
"Completed"
)
}

className="
bg-blue-500
text-white
px-4
py-2
rounded-lg
"

>

Complete

</button>




</div>





</div>



))


}




</div>







</div>


</div>


);


}


export default DoctorDashboard;