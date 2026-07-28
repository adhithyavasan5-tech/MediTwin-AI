import { useState, useEffect } from "react";

import {
  collection,
  addDoc,
  onSnapshot,
  deleteDoc,
  updateDoc,
  doc,
  serverTimestamp
} from "firebase/firestore";

import { db } from "../firebase";

import { toast } from "react-toastify";

import {
  HiPlus,
  HiTrash,
  HiSearch,
  HiPencil
} from "react-icons/hi";


function Doctors() {


const [doctors,setDoctors] = useState([]);

const [search,setSearch] = useState("");


// Form

const [name,setName] = useState("");
const [specialization,setSpecialization] = useState("");
const [experience,setExperience] = useState("");
const [phone,setPhone] = useState("");
const [email,setEmail] = useState("");
const [department,setDepartment] = useState("");
const [availability,setAvailability] = useState("");
const [status,setStatus] = useState("Active");


// Edit

const [editId,setEditId] = useState(null);





// Realtime Fetch

useEffect(()=>{


const unsubscribe = onSnapshot(

collection(db,"doctors"),

(snapshot)=>{


const data = snapshot.docs.map(item=>({

id:item.id,
...item.data()

}));


setDoctors(data);


}


);


return ()=>unsubscribe();


},[]);







// Clear Form

const clearForm=()=>{

setName("");
setSpecialization("");
setExperience("");
setPhone("");
setEmail("");
setDepartment("");
setAvailability("");
setStatus("Active");
setEditId(null);

};








// Add Doctor


const addDoctor = async()=>{


if(
!name ||
!specialization ||
!phone
){

toast.error("Fill required fields");

return;

}



try{


await addDoc(

collection(db,"doctors"),

{

name,
specialization,
experience,
phone,
email,
department,
availability,
status,
createdAt:serverTimestamp()

}

);



toast.success(
"Doctor Added Successfully"
);



clearForm();


}

catch(error){

console.log(error);

toast.error(
"Failed to add doctor"
);

}


};









// Delete Doctor


const deleteDoctor = async(id)=>{


try{


await deleteDoc(

doc(db,"doctors",id)

);



toast.success(
"Doctor Deleted"
);



}

catch(error){

console.log(error);

toast.error(
"Delete failed"
);

}


};









// Edit Doctor


const editDoctor=(doctor)=>{


setEditId(doctor.id);

setName(doctor.name);

setSpecialization(
doctor.specialization
);

setExperience(
doctor.experience
);

setPhone(
doctor.phone
);

setEmail(
doctor.email
);

setDepartment(
doctor.department
);

setAvailability(
doctor.availability
);

setStatus(
doctor.status
);


};









// Update Doctor


const updateDoctor = async()=>{


try{


await updateDoc(

doc(db,"doctors",editId),

{

name,
specialization,
experience,
phone,
email,
department,
availability,
status

}

);



toast.success(
"Doctor Updated"
);



clearForm();


}

catch(error){

console.log(error);

toast.error(
"Update failed"
);

}


};









// Search


const filteredDoctors = doctors.filter((doctor)=>{


const nameMatch =
doctor.name
?.toLowerCase()
.includes(
search.toLowerCase()
);



const specMatch =
doctor.specialization
?.toLowerCase()
.includes(
search.toLowerCase()
);



return nameMatch || specMatch;


});










return (

<div className="
min-h-screen
bg-gradient-to-br
from-sky-50
to-emerald-50
p-6
">


<div className="max-w-7xl mx-auto">



<h1 className="
text-4xl
font-bold
text-sky-700
">

👨‍⚕️ Doctors Management

</h1>


<p className="text-gray-600 mt-2">

Manage hospital doctors

</p>









{/* Search */}


<div className="
mt-6
bg-white
p-4
rounded-2xl
shadow
flex
items-center
gap-3
">


<HiSearch/>


<input

placeholder="Search doctor..."

value={search}

onChange={(e)=>setSearch(e.target.value)}

className="
outline-none
w-full
"

/>


</div>









{/* Form */}



<div className="
bg-white
rounded-3xl
shadow-lg
p-6
mt-6
">


<h2 className="text-xl font-bold">

{
editId
?
"Update Doctor"
:
"Add Doctor"
}

</h2>




<div className="
grid
md:grid-cols-3
gap-4
mt-5
">



<input
placeholder="Doctor Name"
value={name}
onChange={(e)=>setName(e.target.value)}
className="border p-3 rounded-xl"
/>



<input
placeholder="Specialization"
value={specialization}
onChange={(e)=>setSpecialization(e.target.value)}
className="border p-3 rounded-xl"
/>



<input
placeholder="Experience"
value={experience}
onChange={(e)=>setExperience(e.target.value)}
className="border p-3 rounded-xl"
/>



<input
placeholder="Phone"
value={phone}
onChange={(e)=>setPhone(e.target.value)}
className="border p-3 rounded-xl"
/>



<input
placeholder="Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
className="border p-3 rounded-xl"
/>



<input
placeholder="Department"
value={department}
onChange={(e)=>setDepartment(e.target.value)}
className="border p-3 rounded-xl"
/>



<input
placeholder="Availability"
value={availability}
onChange={(e)=>setAvailability(e.target.value)}
className="border p-3 rounded-xl"
/>



<select

value={status}

onChange={(e)=>setStatus(e.target.value)}

className="border p-3 rounded-xl"

>


<option>
Active
</option>

<option>
Busy
</option>

<option>
Leave
</option>


</select>



</div>





<button

onClick={
editId
?
updateDoctor
:
addDoctor
}

className="
mt-5
bg-sky-600
text-white
px-6
py-3
rounded-xl
flex
gap-2
items-center
"

>


{
editId
?
"Update Doctor"
:
<>
<HiPlus/>
Add Doctor
</>
}



</button>


</div>









{/* Doctor Cards */}



<div className="
grid
md:grid-cols-3
gap-6
mt-8
">



{
filteredDoctors.map((doctor)=>(



<div

key={doctor.id}

className="
bg-white
rounded-3xl
shadow-lg
p-6
"

>


<div className="text-4xl">

👨‍⚕️

</div>



<h2 className="text-xl font-bold mt-3">

{doctor.name}

</h2>


<p className="text-gray-500">

{doctor.specialization}

</p>


<p>
⭐ {doctor.experience} Years
</p>


<p>
🏥 {doctor.department}
</p>


<p>
📞 {doctor.phone}
</p>


<p>
📧 {doctor.email}
</p>


<p className="text-green-600">

🕒 {doctor.availability}

</p>



<span className="
inline-block
mt-3
bg-green-100
text-green-700
px-3
py-1
rounded-full
">

{doctor.status}

</span>





<div className="
flex
gap-3
mt-5
">


<button

onClick={()=>editDoctor(doctor)}

className="
bg-yellow-500
text-white
px-4
py-2
rounded-lg
flex
gap-2
"

>

<HiPencil/>

Edit

</button>




<button

onClick={()=>deleteDoctor(doctor.id)}

className="
bg-red-500
text-white
px-4
py-2
rounded-lg
flex
gap-2
"

>

<HiTrash/>

Delete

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


export default Doctors;