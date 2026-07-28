import { useState } from "react";
import { Link } from "react-router-dom";
import {
  signInWithEmailAndPassword
} from "firebase/auth";

import {
  doc,
  getDoc
} from "firebase/firestore";

import { auth, db } from "../firebase";

import {
  useNavigate
} from "react-router-dom";

import {
  toast
} from "react-toastify";


function DoctorLogin(){


const [email,setEmail]=useState("");

const [password,setPassword]=useState("");

const navigate = useNavigate();





// Login Function

const handleLogin = async()=>{


if(!email || !password){

toast.warning(
"Please enter email and password"
);

return;

}



try{


const result =
await signInWithEmailAndPassword(
auth,
email,
password
);




const user=result.user;




// Check doctor collection

const doctorRef =
doc(
db,
"doctors",
user.uid
);



const doctorSnap =
await getDoc(doctorRef);



if(
doctorSnap.exists()
){


toast.success(
"Doctor Login Successful"
);



navigate(
"/doctor-dashboard"
);


}

else{


toast.error(
"Doctor account not found"
);


}



}

catch(error){


console.log(error);


toast.error(
"Invalid email or password"
);


}



};









return(


<div className="
min-h-screen
bg-gradient-to-br
from-blue-50
via-white
to-emerald-50
flex
items-center
justify-center
">


<div className="
bg-white
w-[380px]
p-8
rounded-3xl
shadow-xl
border
">





{/* Logo */}


<div className="
text-center
">


<div className="
text-5xl
mb-4
">

👨‍⚕️

</div>



<h1 className="
text-3xl
font-bold
text-sky-700
">

MediTwin AI

</h1>



<p className="
text-gray-500
mt-2
">

Doctor Portal

</p>



</div>








{/* Form */}


<div className="
mt-8
">


<h2 className="
text-xl
font-bold
text-center
">

Doctor Login

</h2>




<input

type="email"

placeholder="Doctor Email"

value={email}

onChange={
(e)=>setEmail(e.target.value)
}

className="
w-full
border
rounded-xl
p-3
mt-5
outline-none
"

/>





<input

type="password"

placeholder="Password"

value={password}

onChange={
(e)=>setPassword(e.target.value)
}

className="
w-full
border
rounded-xl
p-3
mt-4
outline-none
"

/>






<button

onClick={handleLogin}

className="
w-full
mt-6
bg-sky-600
hover:bg-sky-700
text-white
py-3
rounded-xl
font-semibold
"

>

Login

</button>
<div className="mt-5 text-center">

  <p className="text-gray-500">
    New Doctor?
  </p>


  <Link
    to="/doctor-register"
    className="text-blue-600 font-bold hover:underline"
  >
    Create New Account
  </Link>


</div>



</div>








{/* Features */}


<div className="
grid
grid-cols-3
text-center
text-xs
text-gray-500
mt-8
">


<div>

🩺

<p>
Patients
</p>

</div>


<div>

📋

<p>
Records
</p>

</div>


<div>

🤖

<p>
AI Support
</p>

</div>



</div>






</div>


</div>


);


}


export default DoctorLogin;