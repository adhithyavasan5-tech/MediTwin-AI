import { useEffect, useState } from "react";

import {
  doc,
  getDoc
} from "firebase/firestore";

import {
  onAuthStateChanged
} from "firebase/auth";

import {
  auth,
  db
} from "../firebase";

import {
  useNavigate
} from "react-router-dom";



function AIHealth(){


const [patient,setPatient] = useState(null);

const [score,setScore] = useState(0);

const [risk,setRisk] = useState("");

const [suggestions,setSuggestions] = useState([]);


const navigate = useNavigate();




// Load Patient Data

useEffect(()=>{


const unsubscribe =

onAuthStateChanged(

auth,

async(user)=>{


if(!user){

navigate("/patient-login");

return;

}



// Get patient

const patientRef = doc(
db,
"patients",
user.uid
);


const snap = await getDoc(patientRef);



if(snap.exists()){


const data = snap.data();


setPatient(data);


calculateHealth(data);


}



}


);



return ()=>unsubscribe();



},[navigate]);








// AI Health Calculation

const calculateHealth=(data)=>{


let healthScore = 100;


let advice=[];



// Age Analysis

if(Number(data.age)>=60){

healthScore -= 20;


advice.push(
"Regular health checkups are recommended"
);

}




// Disease Analysis

const disease =
data.disease?.toLowerCase() || "";



if(
disease.includes("diabetes")
){

healthScore -= 25;


advice.push(
"Monitor blood sugar regularly"
);


}



if(
disease.includes("heart")
){

healthScore -= 30;


advice.push(
"Follow heart healthy lifestyle"
);


}




// BP Analysis


const bp =
data.bp?.toLowerCase() || "";



if(
bp.includes("high")
){

healthScore -= 20;


advice.push(
"Maintain blood pressure control"
);


}






if(healthScore>=80){


setRisk("Low Risk 🟢");


}
else if(healthScore>=50){


setRisk("Medium Risk 🟡");


}
else{


setRisk("High Risk 🔴");


}




if(advice.length===0){


advice.push(
"Maintain your healthy lifestyle"
);


}



setScore(healthScore);

setSuggestions(advice);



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
max-w-5xl
mx-auto
">



{/* Header */}


<div className="
bg-white
rounded-3xl
shadow-lg
p-6
">


<h1 className="
text-3xl
font-bold
text-blue-700
">

🤖 AI Health Monitoring

</h1>


<p className="
text-gray-500
mt-2
">

MediTwin AI Personal Health Intelligence

</p>



</div>









{/* Health Score */}


<div className="
bg-white
rounded-3xl
shadow
p-8
mt-6
text-center
">


<h2 className="
text-xl
font-bold
">

Health Score

</h2>



<div className="
text-6xl
font-bold
text-blue-600
mt-5
">

{score}%

</div>



<p className="
text-2xl
mt-4
font-semibold
">

{risk}

</p>



</div>









{/* Patient Info */}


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

👤 Patient Information

</h2>



<p className="mt-4">

Name :
{patient?.name}

</p>



<p>

Age :
{patient?.age || "-"}

</p>



<p>

Disease :
{patient?.disease || "No Disease"}

</p>



<p>

Blood Pressure :
{patient?.bp || "-"}

</p>



</div>









{/* AI Suggestions */}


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
text-green-700
">

💡 AI Recommendations

</h2>



<div className="mt-5 space-y-3">


{

suggestions.map(

(item,index)=>(


<div

key={index}

className="
bg-green-50
p-4
rounded-xl
"

>

✅ {item}


</div>


)


)

}



</div>


</div>









{/* Emergency */}


<div className="
bg-red-50
border
border-red-200
rounded-3xl
p-6
mt-6
">


<h2 className="
text-xl
font-bold
text-red-600
">

🚨 Emergency Monitoring

</h2>


<p className="
text-gray-600
mt-2
">

AI will alert emergency contacts when abnormal health patterns are detected.

</p>


</div>








<button

onClick={()=>navigate("/patient-dashboard")}

className="
mt-6
bg-blue-600
text-white
px-6
py-3
rounded-xl
"

>

⬅ Back Dashboard

</button>






</div>


</div>


);


}


export default AIHealth;