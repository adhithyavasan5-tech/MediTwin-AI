import { useEffect, useState } from "react";

import { collection, getDocs, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";


function RiskPrediction(){


const [age,setAge] = useState("");

const [disease,setDisease] = useState("");

const [bp,setBp] = useState("");

const [heartRate,setHeartRate] = useState("");


const [patients,setPatients] = useState([]);

const [selectedPatient,setSelectedPatient] = useState(null);

const [result,setResult] = useState(null);

const getRecommendation = (risk)=>{


if(risk==="High Risk"){

return "Immediate doctor consultation required. Patient needs priority monitoring.";

}


if(risk==="Medium Risk"){

return "Regular monitoring required. Schedule follow-up consultation.";

}


return "Patient condition is stable. Continue regular health checkups.";

};



// Load Patients

useEffect(()=>{

    loadPatients();

},[]);




useEffect(() => {
    const unsubscribe = onSnapshot(
        collection(db, "patients"),
        (snapshot) => {
            const data = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));

            setPatients(data);
        }
    );

    return () => unsubscribe();
}, []);








// Select Patient


const selectPatient=(id)=>{


const patient = patients.find(
    p=>p.id===id
);


setSelectedPatient(patient);



setAge(patient.age || "");

setDisease(patient.disease || "");

setBp(patient.bp || "");

setHeartRate(patient.heartRate || "");



};









// AI Prediction


const predictRisk = ()=>{


let score = 100;





// Age

if (Number(age) > 60){

score -= 20;

}

else if (Number(age) > 40){

score -= 10;

}






// Disease

if(
disease.toLowerCase()
.includes("diabetes")
){

score -= 20;

}



if(
disease.toLowerCase()
.includes("heart")
){

score -= 30;

}






// Blood Pressure

if ((bp || "").toLowerCase() === "high"){

score -= 20;

}






// Heart Rate

if(Number(heartRate)>100){

score -= 10;

}







let risk="Low Risk";


if(score < 50){

risk="High Risk";

}

else if(score < 75){

risk="Medium Risk";

}






setResult({

score,

risk

});


};









return (

<div className="
min-h-screen
bg-gradient-to-br
from-sky-50
to-emerald-50
p-6
">


<div className="
max-w-4xl
mx-auto
">



<h1 className="
text-4xl
font-bold
text-sky-700
">

🤖 AI Patient Risk Prediction

</h1>



<p className="
text-gray-600
mt-2
">

AI powered health risk analysis system

</p>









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
mb-5
">

Select Patient

</h2>





<select

className="
border
rounded-xl
px-4
py-3
w-full
"

onChange={(e)=>selectPatient(e.target.value)}

>


<option>
Choose Patient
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









<div className="
grid
md:grid-cols-2
gap-5
mt-6
">





<input

className="
border
rounded-xl
px-4
py-3
"

placeholder="Patient Age"

value={age}

onChange={(e)=>setAge(e.target.value)}

/>







<input

className="
border
rounded-xl
px-4
py-3
"

placeholder="Disease"

value={disease}

onChange={(e)=>setDisease(e.target.value)}

/>







<select

className="
border
rounded-xl
px-4
py-3
"

value={bp}

onChange={(e)=>setBp(e.target.value)}

>


<option>
Blood Pressure
</option>

<option>
Normal
</option>

<option>
High
</option>


</select>








<input

className="
border
rounded-xl
px-4
py-3
"

placeholder="Heart Rate"

value={heartRate}

onChange={(e)=>setHeartRate(e.target.value)}

/>




</div>







<button

onClick={predictRisk}

className="
mt-6
bg-sky-600
hover:bg-sky-700
text-white
px-6
py-3
rounded-xl
"

>

🤖 Analyze Risk

</button>



</div>







{
result &&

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
text-sky-700
">

🤖 AI Health Analysis

</h2>





<div className={`
mt-5
p-6
rounded-2xl
${
result.risk==="High Risk"
?
"bg-red-100"
:
result.risk==="Medium Risk"
?
"bg-yellow-100"
:
"bg-green-100"
}
`}>



<h3 className="text-3xl font-bold">


{
result.risk==="High Risk"
?
"🔴 High Risk"
:
result.risk==="Medium Risk"
?
"🟡 Medium Risk"
:
"🟢 Low Risk"
}


</h3>






<p className="
mt-4
text-xl
">

Health Score:

<span className="font-bold">

 {result.score}%

</span>


</p>






<p className="
mt-4
text-lg
">


Recommendation:


</p>



<p className="
mt-2
font-semibold
">

{getRecommendation(result.risk)}

</p>





</div>



</div>


}




</div>

</div>

);


}


export default RiskPrediction;