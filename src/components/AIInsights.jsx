import { useEffect, useState } from "react";


function AIInsights({ 
    patients = [], 
    appointments = [], 
    doctors = [] 
}) {


const [insights,setInsights] = useState([]);





useEffect(()=>{


generateInsights();


},[
patients,
appointments,
doctors
]);







const generateInsights = ()=>{


let data=[];



// Patient Growth

if(patients.length > 50){

data.push({

type:"warning",

icon:"⚠️",

title:"High Patient Flow",

message:
"Patient volume is increasing. Consider adding more consultation slots."

});

}

else{


data.push({

type:"success",

icon:"✅",

title:"Patient Management",

message:
"Current patient load is under control."

});


}






// Appointment Analysis


const completed =
appointments.filter(
a=>a.status==="Completed"
).length;



const completionRate =
appointments.length > 0
?
Math.round(
(completed / appointments.length)*100
)
:
0;





if(completionRate >= 80){


data.push({

type:"success",

icon:"📈",

title:"Appointment Efficiency",

message:
`Appointment completion rate is ${completionRate}%. Excellent workflow performance.`

});


}

else{


data.push({

type:"warning",

icon:"⏳",

title:"Appointment Delay",

message:
`Only ${completionRate}% appointments completed. Improve queue management.`

});


}







// Doctor Availability


if(doctors.length >= 5){


data.push({

type:"success",

icon:"👨‍⚕️",

title:"Doctor Availability",

message:
"Good doctor availability detected for current patient demand."

});


}

else{


data.push({

type:"warning",

icon:"🩺",

title:"Doctor Requirement",

message:
"Consider adding more doctors to reduce waiting time."

});


}






// Emergency Insight


data.push({

type:"info",

icon:"🤖",

title:"AI Health Monitoring",

message:
"AI system is continuously analyzing patient data and hospital operations."

});




setInsights(data);



};










return(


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

🤖 AI Hospital Insights

</h2>



<p className="
text-gray-500
mt-2
">

Smart analysis based on hospital data

</p>







<div className="
grid
md:grid-cols-2
gap-5
mt-6
">



{

insights.map((item,index)=>(


<div

key={index}

className={`
rounded-2xl
p-5
border

${
item.type==="success"

?
"bg-green-50 border-green-200"

:

item.type==="warning"

?
"bg-yellow-50 border-yellow-200"

:

"bg-blue-50 border-blue-200"

}

`}

>


<div className="
text-4xl
">

{item.icon}

</div>



<h3 className="
font-bold
text-lg
mt-3
">

{item.title}

</h3>




<p className="
text-gray-600
mt-2
">

{item.message}

</p>



</div>


))


}




</div>





</div>


);


}



export default AIInsights;