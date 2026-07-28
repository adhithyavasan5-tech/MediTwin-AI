import { useEffect, useState } from "react";

import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import AIInsights from "../components/AIInsights";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";


import {
    collection,
    getDocs
} from "firebase/firestore";

import { db } from "../firebase";


import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell
} from "recharts";





function Reports(){


const [patients,setPatients]=useState([]);

const [appointments,setAppointments]=useState([]);

const [doctors,setDoctors]=useState([]);






useEffect(()=>{

loadReports();

},[]);








// Load Firebase Data

const loadReports=async()=>{


const patientSnap =
await getDocs(
collection(db,"patients")
);


setPatients(

patientSnap.docs.map(d=>({

id:d.id,

...d.data()

}))

);






const doctorSnap =
await getDocs(
collection(db,"doctors")
);


setDoctors(

doctorSnap.docs.map(d=>({

id:d.id,

...d.data()

}))

);







const appointmentSnap =
await getDocs(
collection(db,"appointments")
);


setAppointments(

appointmentSnap.docs.map(d=>({

id:d.id,

...d.data()

}))

);



};









// Excel Export

const exportExcel=(data,fileName)=>{


const worksheet =
XLSX.utils.json_to_sheet(data);



const workbook =
XLSX.utils.book_new();



XLSX.utils.book_append_sheet(

workbook,

worksheet,

"Report"

);




const excelBuffer =
XLSX.write(

workbook,

{

bookType:"xlsx",

type:"array"

}

);




const file =
new Blob(

[excelBuffer],

{

type:
"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"

}

);




saveAs(

file,

`${fileName}.xlsx`

);


};









// PDF Export

const exportPDF=(data,title)=>{


const doc =
new jsPDF();



doc.setFontSize(18);


doc.text(

"MediTwin AI - Hospital Report",

14,

20

);



doc.setFontSize(12);


doc.text(

title,

14,

30

);



if(data.length>0){


autoTable(doc,{

head:[Object.keys(data[0])],

body:data.map(item=>Object.values(item)),

startY:40

});


}



doc.save(

`${title}.pdf`

);



};













const statusData=[


{

name:"Pending",

value:
appointments.filter(
a=>a.status==="Pending"
).length

},



{

name:"Approved",

value:
appointments.filter(
a=>a.status==="Approved"
).length

},



{

name:"Completed",

value:
appointments.filter(
a=>a.status==="Completed"
).length

}


];









const doctorData = doctors.map((d)=>({


name:d.name,


appointments:

appointments.filter(

a=>a.doctor===d.name

).length



}));










return (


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



<h1 className="
text-4xl
font-bold
text-sky-700
">

📊 Hospital Reports

</h1>



<p className="
text-gray-600
mt-2
">

AI Powered Hospital Analytics

</p>









{/* Summary Cards */}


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

<h2>
👥 Patients
</h2>

<p className="
text-4xl
font-bold
text-sky-600
">

{patients.length}

</p>

</div>





<div className="
bg-white
rounded-3xl
shadow
p-6
">

<h2>
👨‍⚕️ Doctors
</h2>

<p className="
text-4xl
font-bold
text-green-600
">

{doctors.length}

</p>

</div>





<div className="
bg-white
rounded-3xl
shadow
p-6
">

<h2>
📅 Appointments
</h2>

<p className="
text-4xl
font-bold
text-purple-600
">

{appointments.length}

</p>

</div>



</div>









{/* Export Section */}


<div className="
bg-white
rounded-3xl
shadow
p-6
mt-8
flex
gap-4
flex-wrap
">


<button

onClick={()=>exportExcel(
patients,
"Patients_Report"
)}

className="
bg-sky-600
text-white
px-5
py-3
rounded-xl
">

📄 Patients Excel

</button>





<button

onClick={()=>exportExcel(
doctors,
"Doctors_Report"
)}

className="
bg-green-600
text-white
px-5
py-3
rounded-xl
">

📄 Doctors Excel

</button>





<button

onClick={()=>exportExcel(
appointments,
"Appointments_Report"
)}

className="
bg-orange-500
text-white
px-5
py-3
rounded-xl
">

📄 Appointment Excel

</button>







<button

onClick={()=>exportPDF(
patients,
"Patients_Report"
)}

className="
bg-red-600
text-white
px-5
py-3
rounded-xl
">

📑 Patients PDF

</button>




</div>









{/* Pie Chart */}



<div className="
bg-white
rounded-3xl
shadow
p-6
mt-8
">


<h2 className="
text-xl
font-bold
mb-5
">

Appointment Status

</h2>



<ResponsiveContainer
width="100%"
height={300}
>


<PieChart>


<Pie

data={statusData}

dataKey="value"

nameKey="name"

outerRadius={100}

>


{

statusData.map(

(entry,index)=>(

<Cell key={index}/>

)

)

}


</Pie>


<Tooltip/>


</PieChart>


</ResponsiveContainer>



</div>









{/* Doctor Chart */}



<div className="
bg-white
rounded-3xl
shadow
p-6
mt-8
">


<h2 className="
text-xl
font-bold
mb-5
">

Doctor Performance

</h2>



<ResponsiveContainer
width="100%"
height={300}
>


<BarChart
data={doctorData}
>


<XAxis
dataKey="name"
/>


<YAxis/>


<Tooltip/>


<Bar
dataKey="appointments"
/>


</BarChart>


</ResponsiveContainer>



</div>

{/* AI Insights */}

<AIInsights

patients={patients}

appointments={appointments}

doctors={doctors}

/>



</div>


</div>


);


}



export default Reports;