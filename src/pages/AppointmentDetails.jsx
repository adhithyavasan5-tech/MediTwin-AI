import { useEffect, useState } from "react";

import {
  doc,
  getDoc
} from "firebase/firestore";

import {
  useParams,
  useNavigate
} from "react-router-dom";

import {
  db
} from "../firebase";



function AppointmentDetails(){


const {id} = useParams();

const navigate = useNavigate();


const [appointment,setAppointment] = useState(null);





useEffect(()=>{


loadAppointment();


},[]);





const loadAppointment = async()=>{


const ref = doc(
db,
"appointments",
id
);



const snap = await getDoc(ref);



if(snap.exists()){


setAppointment({

id:snap.id,

...snap.data()

});


}



};









if(!appointment){


return(

<div className="
min-h-screen
flex
items-center
justify-center
">

<h1 className="text-xl">

Loading Appointment...

</h1>

</div>

);


}








return(


<div className="
min-h-screen
bg-gradient-to-br
from-sky-50
to-emerald-50
p-6
">


<div className="
max-w-3xl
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
text-sky-700
">

📅 Appointment Details

</h1>







<div className="
mt-8
space-y-4
">



<div>

<h3 className="font-bold">

👤 Patient

</h3>

<p>

{appointment.patient}

</p>

</div>






<div>

<h3 className="font-bold">

👨‍⚕️ Doctor

</h3>

<p>

{appointment.doctor}

</p>

</div>






<div>

<h3 className="font-bold">

📆 Date

</h3>

<p>

{appointment.date}

</p>

</div>






<div>

<h3 className="font-bold">

⏰ Time

</h3>

<p>

{appointment.time}

</p>

</div>






<div>

<h3 className="font-bold">

🎫 Token Number

</h3>

<p>

{appointment.token || "-"}

</p>

</div>






<div>

<h3 className="font-bold">

📝 Reason

</h3>

<p>

{appointment.reason}

</p>

</div>






<div>

<h3 className="font-bold">

Status

</h3>


<span className={`

inline-block

mt-2

px-4

py-2

rounded-full

text-white


${
appointment.status==="Completed"

?

"bg-blue-600"

:

appointment.status==="Approved"

?

"bg-green-600"

:

appointment.status==="Rejected"

?

"bg-red-600"

:

"bg-yellow-500"

}

`}>

{appointment.status}

</span>


</div>




</div>









<button

onClick={()=>navigate(-1)}

className="
mt-8
bg-sky-600
text-white
px-6
py-3
rounded-xl
"

>

⬅ Back

</button>






</div>


</div>


</div>


);


}


export default AppointmentDetails;