import { useEffect, useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { useNavigate } from "react-router-dom";

import {
  doc,
  getDoc,
  collection,
  query,
  where,
  onSnapshot,
} from "firebase/firestore";

import {
  onAuthStateChanged,
  signOut,
} from "firebase/auth";

import { auth, db } from "../firebase";
import { toast } from "react-toastify";

function PatientDashboard() {
  const navigate = useNavigate();

  const [patient, setPatient] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [queue, setQueue] = useState(null);

  useEffect(() => {
    let unsubscribeAppointments = null;
    let unsubscribeQueue = null;

    const unsubscribeAuth = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        navigate("/patient-login");
        return;
      }

      // Queue Listener
      unsubscribeQueue = onSnapshot(
        doc(db, "hospitalQueue", "mainQueue"),
        (snap) => {
          if (snap.exists()) {
            setQueue(snap.data());
          }
        }
      );

      // Patient Details
      const patientSnap = await getDoc(
        doc(db, "patients", user.uid)
      );

      if (patientSnap.exists()) {
        setPatient(patientSnap.data());
      }

      // Appointment Listener
      const q = query(
        collection(db, "appointments"),
        where("patientId", "==", user.uid)
      );

      unsubscribeAppointments = onSnapshot(q, (snapshot) => {
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setAppointments(data);
      });
    });

    return () => {
      unsubscribeAuth();

      if (unsubscribeAppointments)
        unsubscribeAppointments();

      if (unsubscribeQueue)
        unsubscribeQueue();
    };
  }, [navigate]);

  const logout = async () => {
    await signOut(auth);

    toast.success("Logged out successfully");

    navigate("/patient-login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-emerald-50 p-6">
      <div className="max-w-6xl mx-auto">

        {/* HEADER */}
        <div className="bg-white rounded-3xl shadow-lg p-6 flex justify-between items-center">

          <div>
            <h1 className="text-3xl font-bold text-blue-700">
              🏥 MediTwin AI
            </h1>

            <p className="text-gray-500">
              Patient Dashboard
            </p>
          </div>

          <div className="flex gap-3">

            <button
              onClick={() => navigate("/book-appointment")}
              className="bg-blue-600 text-white px-5 py-3 rounded-xl"
            >
              ➕ Book
            </button>

            <button
              onClick={logout}
              className="bg-red-500 text-white px-5 py-3 rounded-xl"
            >
              Logout
            </button>

          </div>

        </div>

        {/* WELCOME */}
        <div className="bg-white rounded-3xl shadow p-6 mt-6">

          <h2 className="text-2xl font-bold">
            Welcome 👋 {patient?.name}
          </h2>

          <p className="text-gray-500">
            Manage your digital health profile
          </p>

        </div>

        {/* AI Queue */}
        <div className="bg-white rounded-3xl shadow p-6 mt-4">

          <h2 className="text-xl font-bold text-blue-700">
            AI Queue Status
          </h2>

          <p className="mt-2 font-bold">
            Current Token : {queue?.currentToken ?? "-"}
          </p>

        </div>

        {/* PROFILE */}
        <div className="bg-white rounded-3xl shadow p-6 mt-6">

          <h2 className="text-xl font-bold">
            👤 My Profile
          </h2>

          <button
            onClick={() => navigate("/patient-profile")}
            className="mt-5 bg-purple-600 text-white px-5 py-3 rounded-xl hover:bg-purple-700"
          >
            ✏️ Edit Profile
          </button>

          <p className="mt-4">
            Name : {patient?.name || "-"}
          </p>

          <p>
            Email : {patient?.email || "-"}
          </p>

          <p>
            Phone : {patient?.phone || "-"}
          </p>

          <p>
            Blood Group : {patient?.bloodGroup || "-"}
          </p>

        </div>

        {/* APPOINTMENTS */}
        <div className="bg-white rounded-3xl shadow p-6 mt-8">

          <h2 className="text-2xl font-bold text-blue-700">
            📅 My Appointments
          </h2>
          {
  appointments.length === 0 ? (
    <p className="mt-5 text-gray-500">
      No appointments found
    </p>
  ) : (
    appointments.map((app) => {

      const patientToken =
        parseInt(
          String(app.token || "").replace(/\D/g, ""),
          10
        ) || 0;

      const currentToken =
        Number(queue?.currentToken || 0);

      const queuePosition =
        Math.max(patientToken - currentToken, 0);

      const waitingTime =
        queuePosition *
        Number(queue?.averageConsultationTime || 5);

      const expectedTime = new Date(
        Date.now() + waitingTime * 60000
      ).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });

      return (
        <div
          key={app.id}
          className="border rounded-xl p-5 mt-5"
        >
          <h3 className="text-xl font-bold">
            🎫 Token : {app.token}
          </h3>

          <div className="grid md:grid-cols-2 gap-4 mt-4">

            <div className="bg-blue-50 p-4 rounded-xl">
              <p><b>📢 Current Token:</b> {currentToken}</p>
            </div>

            <div className="bg-green-50 p-4 rounded-xl">
              <p><b>📍 Queue Position:</b> {queuePosition}</p>
            </div>

            <div className="bg-yellow-50 p-4 rounded-xl">
              <p><b>⏳ Waiting Time:</b> {waitingTime} mins</p>
            </div>

            <div className="bg-purple-50 p-4 rounded-xl">
              <p><b>🕒 Expected Time:</b> {expectedTime}</p>
            </div>

          </div>

          <div className="mt-5 space-y-2">

            <p>
              👨‍⚕️ <b>Doctor:</b> {app.doctor}
            </p>

            <p>
              📅 <b>Date:</b> {app.date}
            </p>

            <p>
              ⏰ <b>Time:</b> {app.time || "10:30 AM"}
            </p>

            <p>
              📝 <b>Reason:</b>{" "}
              {app.reason || "General Consultation"}
            </p>

          </div>

          <div className="mt-5">
            <h3 className="font-bold text-lg">
              📱 Appointment QR
            </h3>

            <QRCodeCanvas
              value={JSON.stringify({
                appointmentId: app.id,
                patientId: app.patientId,
                patientName: app.patientName,
                doctor: app.doctor,
                date: app.date,
                token: app.token,
                status: app.status,
              })}
              size={160}
            />
          </div>
{
 currentToken >= patientToken ? (

 <div className="
 bg-green-100
 text-green-700
 p-4
 rounded-xl
 mt-5
 font-bold
 ">

 🟢 Your Turn Now
 Please Proceed To Doctor

 </div>


 ):(

 <div className="
 bg-blue-100
 text-blue-700
 p-4
 rounded-xl
 mt-5
 ">

 ⏳ You are {queuePosition} patients away

 </div>


 )
}
          <span
            className={`inline-block mt-5 px-4 py-2 rounded-full text-white ${
              app.status === "Approved"
                ? "bg-green-500"
                : app.status === "Completed"
                ? "bg-blue-500"
                : app.status === "Cancelled"
                ? "bg-red-500"
                : "bg-yellow-500"
            }`}
          >
            {app.status}
          </span>

        </div>
      );
    })
  )
}

        </div>
      </div>
    </div>
  );
}

export default PatientDashboard;