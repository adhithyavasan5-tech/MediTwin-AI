import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import {
  collection,
  doc,
  onSnapshot,
  updateDoc,
} from "firebase/firestore";

import {
  onAuthStateChanged,
  signOut,
} from "firebase/auth";

import { auth, db } from "../firebase";

import DashboardCharts from "../components/DashboardCharts";

import {
  HiOutlineCalendar,
  HiOutlineClipboardList,
  HiOutlineHeart,
  HiOutlineLogout,
  HiUserGroup,
} from "react-icons/hi";
function formatWaitingTime(minutes) {
  if (!minutes || minutes <= 0) {
    return "0 min";
  }

  if (minutes < 60) {
    return `${minutes} min`;
  }

  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;

  return `${hours} hr ${mins} min`;
}
function Dashboard() {


const [user,setUser] = useState(null);
const [doctorStatus, setDoctorStatus] = useState([]);
const [queue,setQueue] = useState({

  currentToken:1,
  averageConsultationTime:5,
  doctorDelay:0,
  emergencyDelay:0

});


const [queuePosition,setQueuePosition] = useState(0);


const [patientCount,setPatientCount] = useState(0);
const [doctorCount,setDoctorCount] = useState(0);
const [appointmentCount,setAppointmentCount] = useState(0);
const [pendingCount,setPendingCount] = useState(0);


const [patients,setPatients] = useState([]);

const [recentAppointments,setRecentAppointments] = useState([]);


const [riskData,setRiskData] = useState({

high:0,
medium:0,
low:0

});


const navigate = useNavigate();




// Risk Calculation

const calculateRisk = (patientsList)=>{


let high=0;
let medium=0;
let low=0;



patientsList.forEach((patient)=>{


let score=100;



if(Number(patient.age)>=60){

score-=25;

}



const disease =
patient.disease?.toLowerCase() || "";



if(
disease.includes("diabetes") ||
disease.includes("heart") ||
disease.includes("kidney")
){

score-=30;

}



if(
(patient.bp || "")
.toLowerCase()
.includes("high")
){

score-=25;

}



if(Number(patient.sugar)>180){

score-=20;

}




if(score<=40){

high++;

}
else if(score<=70){

medium++;

}
else{

low++;

}


});



setRiskData({

high,
medium,
low

});


};




// Live Queue Listener

const loadQueue = ()=>{


const unsubscribe = onSnapshot(

doc(db,"hospitalQueue","mainQueue"),

(snapshot)=>{


if(snapshot.exists()){

setQueue(snapshot.data());

}


}

);

return unsubscribe;


};






// Next Token


const nextToken = async()=>{


try{


const newToken =
queue.currentToken + 1;



await updateDoc(

doc(db,"hospitalQueue","mainQueue"),

{

currentToken:newToken

}

);



setQueue({

...queue,

currentToken:newToken

});



toast.success(

`Current Token : A${String(newToken).padStart(3,"0")}`

);



}
catch(error){


toast.error(

"Failed to update token"

);


}


};








// Logout


const handleLogout = async()=>{


await signOut(auth);

navigate("/login");


};









// Firebase Listener


useEffect(()=>{


const unsubscribeQueue = loadQueue();



let unsubscribePatients = ()=>{};
let unsubscribeDoctors = ()=>{};
let unsubscribeAppointments = ()=>{};




const unsubscribeAuth =

onAuthStateChanged(

auth,

(currentUser)=>{


if(!currentUser){

navigate("/login");

return;

}



setUser(currentUser);






unsubscribePatients = onSnapshot(

collection(db,"patients"),

(snapshot)=>{


setPatientCount(snapshot.size);



const data =
snapshot.docs.map((doc)=>({

id:doc.id,

...doc.data()

}));


setPatients(data);


calculateRisk(data);


}

);






unsubscribeDoctors = onSnapshot(

collection(db,"doctors"),

(snapshot)=>{


setDoctorCount(snapshot.size);


const data =
snapshot.docs.map(doc=>({

id:doc.id,
...doc.data()

}));


setDoctorStatus(data);


}

);







unsubscribeAppointments = onSnapshot(

collection(db,"appointments"),

(snapshot)=>{


setAppointmentCount(snapshot.size);



const data = snapshot.docs.map((doc)=>({

id:doc.id,

...doc.data()

}));



const pending = data.filter(
  (item)=>item.status==="Pending"
);


setPendingCount(
  pending.length
);


setQueuePosition(
  pending.length
);



setRecentAppointments(

data.slice(-5).reverse()

);



}

);




}

);





return ()=>{


unsubscribeAuth();

unsubscribePatients();

unsubscribeDoctors();

unsubscribeAppointments();

unsubscribeQueue();


};



},[navigate]);
  // ---------------------------------------------------------------------------
  // Stat Cards Data Config
  // ---------------------------------------------------------------------------
  const cards = [
    {
      title: "Total Patients",
      value: patientCount,
      icon: <HiUserGroup />
    },
    {
      title: "Doctors",
      value: doctorCount,
      icon: <HiOutlineHeart />
    },
    {
      title: "Appointments",
      value: appointmentCount,
      icon: <HiOutlineCalendar />
    },
    {
      title: "Pending Queue",
      value: pendingCount,
      icon: <HiOutlineClipboardList />
    }
  ];

  // ---------------------------------------------------------------------------
  // Render JSX
  // ---------------------------------------------------------------------------
  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-emerald-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-3xl shadow-lg p-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-sky-700">
              🏥 MediTwin AI
            </h1>
            <p className="text-gray-500 mt-2">
              Smart Hospital Digital Twin Dashboard
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-red-500 text-white px-5 py-3 rounded-xl"
          >
            <HiOutlineLogout />
            Logout
          </button>
        </div>

        {/* Navigation */}
        <div className="mt-6 bg-white rounded-3xl shadow p-4 flex gap-4 flex-wrap">
          <Link
            to="/dashboard"
            className="bg-sky-600 text-white px-5 py-3 rounded-xl"
          >
            🏠 Dashboard
          </Link>

          <Link
            to="/patients"
            className="bg-emerald-600 text-white px-5 py-3 rounded-xl"
          >
            👨‍⚕️ Patients
          </Link>

          <Link
            to="/doctors"
            className="bg-purple-600 text-white px-5 py-3 rounded-xl"
          >
            👨‍⚕️ Doctors
          </Link>

          <Link
            to="/appointments"
            className="bg-orange-500 text-white px-5 py-3 rounded-xl"
          >
            📅 Appointments
          </Link>

          <Link
            to="/reports"
            className="bg-indigo-600 text-white px-5 py-3 rounded-xl"
          >
            📊 Reports
          </Link>
<Link
to="/consultation"
className="bg-teal-600 text-white px-5 py-3 rounded-xl"
>
🩺 Consultation
</Link>
          <Link
            to="/risk-prediction"
            className="bg-red-600 text-white px-5 py-3 rounded-xl"
          >
            🤖 AI Risk
          </Link>
          <Link
 to="/hospital-map"
 className="bg-blue-600 text-white px-5 py-3 rounded-xl"
>
 🗺️ Hospital Map
</Link>
        </div>

        {/* Welcome */}
        <div className="mt-6 bg-white rounded-3xl shadow p-6">
          <h2 className="text-xl font-bold">Welcome 👋</h2>
          <p className="text-gray-500 mt-2">{user?.email}</p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-lg p-6 hover:scale-105 transition"
            >
              <div className="text-4xl text-sky-600">{card.icon}</div>
              <h3 className="mt-5 text-gray-600">{card.title}</h3>
              <p className="text-3xl font-bold mt-2">{card.value}</p>
            </div>
          ))}
        </div>

        {/* Live Queue */}
        <div className="bg-white rounded-3xl shadow-lg p-6 mt-8">
          <h2 className="text-2xl font-bold text-sky-700">🎫 Live Queue</h2>

          <div className="mt-5">
            <h3 className="text-gray-500">Current Token</h3>
            <p className="text-5xl font-bold text-sky-600 mt-2">
              A{String(queue.currentToken).padStart(3, "0")}
            </p>

            <p className="mt-3 text-gray-600">
              Average Consultation : {queue.averageConsultationTime} mins
            </p>
<p className="mt-3 text-gray-600">
  ⏳ Waiting Time :

  <b>
    {formatWaitingTime(
      queuePosition * queue.averageConsultationTime
    )}
  </b>

</p>
            <button
              onClick={nextToken}
              className="mt-6 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl"
            >
              ➜ Next Token
            </button>
          </div>
        </div>

        {/* AI Health Monitoring */}
        <div className="bg-white rounded-3xl shadow-lg p-6 mt-8">
          <h2 className="text-2xl font-bold text-sky-700">
            🤖 AI Health Monitoring
          </h2>

          <div className="grid md:grid-cols-3 gap-5 mt-6">
            <div className="bg-red-100 rounded-2xl p-5">
              <h3>🔴 High Risk</h3>
              <p className="text-3xl font-bold">{riskData.high}</p>
            </div>

            <div className="bg-yellow-100 rounded-2xl p-5">
              <h3>🟡 Medium Risk</h3>
              <p className="text-3xl font-bold">{riskData.medium}</p>
            </div>

            <div className="bg-green-100 rounded-2xl p-5">
              <h3>🟢 Low Risk</h3>
              <p className="text-3xl font-bold">{riskData.low}</p>
            </div>
          </div>
        </div>
{/* Doctor Status Monitor */}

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

👨‍⚕️ Doctor Availability

</h2>



<div className="
grid
md:grid-cols-3
gap-5
mt-6
">


{
doctorStatus.map((doctor)=>(


<div
key={doctor.id}
className="
border
rounded-2xl
p-5
"
>


<h3 className="font-bold text-lg">

Dr. {doctor.name}

</h3>


<p className="text-gray-500">

{doctor.specialization}

</p>



<span
className={`
inline-block
mt-3
px-4
py-2
rounded-full
text-white

${
doctor.status==="Busy"
?
"bg-red-500"
:
"bg-green-500"

}

`}
>


{
doctor.status || "Available"
}


</span>


</div>


))

}


</div>


</div>
        {/* Charts */}
        <DashboardCharts patients={patients} />

        {/* Recent Appointments */}
        <div className="bg-white rounded-3xl shadow-lg p-6 mt-8">
          <h2 className="text-2xl font-bold text-sky-700 mb-5">
            📅 Recent Appointments
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="p-3 text-left">Token</th>
                  <th className="p-3 text-left">Patient</th>
                  <th className="p-3 text-left">Doctor</th>
                  <th className="p-3 text-left">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentAppointments.map((a) => (
                  <tr key={a.id} className="border-b">
                    <td className="p-3">🎫 {a.token || "-"}</td>
                    <td className="p-3">{a.patient}</td>
                    <td className="p-3">{a.doctor}</td>
                    <td className="p-3">
                      <span
                        className={
                          a.status === "Completed"
                            ? "text-blue-600 font-bold"
                            : a.status === "Approved"
                            ? "text-green-600 font-bold"
                            : "text-orange-600 font-bold"
                        }
                      >
                        {a.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Patients */}
        <div className="bg-white rounded-3xl shadow-lg p-6 mt-8">
          <h2 className="text-2xl font-bold text-sky-700 mb-5">
            🕒 Recent Patients
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="p-3 text-left">Name</th>
                  <th className="p-3 text-left">Age</th>
                  <th className="p-3 text-left">Gender</th>
                  <th className="p-3 text-left">Disease</th>
                  <th className="p-3 text-left">Doctor</th>
                </tr>
              </thead>
              <tbody>
                {patients.slice(0, 5).map((patient) => (
                  <tr key={patient.id} className="border-b hover:bg-sky-50">
                    <td className="p-3">{patient.name}</td>
                    <td className="p-3">{patient.age}</td>
                    <td className="p-3">{patient.gender || "-"}</td>
                    <td className="p-3">{patient.disease || "-"}</td>
                    <td className="p-3">{patient.doctor || "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;