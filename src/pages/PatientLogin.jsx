import { FcGoogle } from "react-icons/fc";
import { Link } from "react-router-dom";
import {
  signInWithPopup,
  GoogleAuthProvider
} from "firebase/auth";

import {
  doc,
  getDoc,
  setDoc
} from "firebase/firestore";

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


function PatientLogin() {


const navigate = useNavigate();



// Google Login

const googleLogin = async()=>{


try{


const provider = new GoogleAuthProvider();

const result = await signInWithPopup(
  auth,
  provider
);

const user = result.user;


// Patient collection reference
const patientRef = doc(
  db,
  "patients",
  user.uid
);


// Check existing patient
const patientSnap = await getDoc(
  patientRef
);


// New patient create
if(!patientSnap.exists()){

 await setDoc(
   patientRef,
   {
    uid:user.uid,
    name:user.displayName,
    email:user.email,
    photo:user.photoURL,
    phone:"",
    age:"",
    gender:"",
    bloodGroup:"",
    createdAt:new Date(),
    role:"patient"
   }
 );

}


toast.success(
"Patient Login Successful 🎉"
);



navigate(
"/patient-dashboard"
);



}
catch(error){

console.log("Google Login Error:", error);

toast.error(error.code);

}

};







return (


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

🏥

</div>



<h1 className="
text-3xl
font-bold
text-blue-700
">

MediTwin AI

</h1>



<p className="
text-gray-500
mt-2
">

Your Smart Digital Health Partner

</p>


</div>









{/* Patient Login */}


<div className="
mt-8
">


<h2 className="
text-xl
font-semibold
text-center
">

Patient Portal

</h2>




<p className="
text-sm
text-gray-500
text-center
mt-2
">

Access your digital health identity

</p>






<button


onClick={googleLogin}


className="
mt-6
w-full
flex
items-center
justify-center
gap-3
border
rounded-xl
py-3
font-medium
hover:bg-gray-50
transition
"


>


<FcGoogle size={25}/>


Continue with Google


</button>
<p className="text-center mt-6 text-gray-600">
  New User?{" "}
  <Link
    to="/patient-register"
    className="text-blue-600 font-semibold"
  >
    Create Account
  </Link>
</p>


</div>









{/* Features */}


<div className="
mt-8
grid
grid-cols-3
text-center
text-xs
text-gray-500
">


<div>

🔒

<p>
Secure
</p>

</div>



<div>

🩺

<p>
Medical
</p>

</div>



<div>

⚡

<p>
Fast
</p>

</div>



</div>







</div>


</div>


);


}


export default PatientLogin;