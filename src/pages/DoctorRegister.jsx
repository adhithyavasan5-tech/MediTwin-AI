import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  createUserWithEmailAndPassword
} from "firebase/auth";

import {
  doc,
  setDoc
} from "firebase/firestore";

import {
  auth,
  db
} from "../firebase";


function DoctorRegister(){

const navigate = useNavigate();


const [form,setForm] = useState({

name:"",
email:"",
password:"",
specialization:"",
hospital:""

});


const handleChange=(e)=>{

setForm({

...form,

[e.target.name]:e.target.value

});

};



const handleRegister=async()=>{

try{


const userCredential =
await createUserWithEmailAndPassword(

auth,

form.email,

form.password

);


const uid =
userCredential.user.uid;



await setDoc(

doc(db,"doctors",uid),

{

id:uid,

name:form.name,

email:form.email,

specialization:form.specialization,

hospital:form.hospital,

role:"doctor"

}

);



alert("Doctor Registration Successful");


navigate("/doctor-login");


}

catch(error){

alert(error.message);

}


};



return(

<div className="min-h-screen flex items-center justify-center bg-sky-50">


<div className="bg-white p-8 rounded-3xl shadow-xl w-96">


<h1 className="text-3xl font-bold text-blue-600 text-center">

🏥 MediTwin AI

</h1>


<h2 className="text-xl font-bold text-center mt-5">

Doctor Registration

</h2>



<input

name="name"

onChange={handleChange}

placeholder="Doctor Name"

className="w-full border p-3 rounded-xl mt-5"

/>



<input

name="email"

onChange={handleChange}

placeholder="Doctor Email"

className="w-full border p-3 rounded-xl mt-3"

/>



<input

name="password"

onChange={handleChange}

type="password"

placeholder="Password"

className="w-full border p-3 rounded-xl mt-3"

/>



<input

name="specialization"

onChange={handleChange}

placeholder="Specialization"

className="w-full border p-3 rounded-xl mt-3"

/>



<input

name="hospital"

onChange={handleChange}

placeholder="Hospital Name"

className="w-full border p-3 rounded-xl mt-3"

/>



<button

onClick={handleRegister}

className="w-full bg-blue-600 text-white p-3 rounded-xl mt-5"

>

Register

</button>



</div>


</div>

)


}


export default DoctorRegister;