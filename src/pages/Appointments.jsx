import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import { useNavigate } from "react-router-dom";
import {
  collection,
  addDoc,
  onSnapshot,
  deleteDoc,
  doc,
  updateDoc
} from "firebase/firestore";

import { db, auth } from "../firebase";
import { generateQRCode } from "../utils/qrcode";
import {
  getStorage,
  ref,
  uploadString,
  getDownloadURL,
} from "firebase/storage";

function Appointments() {

const navigate = useNavigate();
  const [appointments, setAppointments] = useState([]);

  const [doctors, setDoctors] = useState([]);


  const [patient, setPatient] = useState("");
  const [doctor, setDoctor] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [reason, setReason] = useState("");

  const [priority, setPriority] = useState("Normal");


  const [search, setSearch] = useState("");

const [qrCode, setQrCode] = useState("");



  // ===============================
  // REALTIME DATA LOAD
  // ===============================

  useEffect(() => {


    const unsubscribeAppointments = onSnapshot(

      collection(db, "appointments"),

      (snapshot) => {


        const data = snapshot.docs.map((d) => (

          {
            id: d.id,
            ...d.data()
          }

        ));


        setAppointments(data);


      }

    );





    const unsubscribeDoctors = onSnapshot(

      collection(db, "doctors"),

      (snapshot) => {


        const data = snapshot.docs.map((d) => (

          {
            id: d.id,
            ...d.data()
          }

        ));


        setDoctors(data);


      }

    );





    return () => {

      unsubscribeAppointments();
      unsubscribeDoctors();

    };


  }, []);









  // ===============================
  // ADD APPOINTMENT
  // ===============================


  const addAppointment = async () => {


    if (
      !patient ||
      !doctor ||
      !date ||
      !time
    ) {

      toast.warning(
        "Please fill required fields"
      );

      return;

    }





    const tokenNumber = appointments.length + 1;



    const appointment = {


      patient,

      patientId: auth.currentUser?.uid || "",
      doctor,

      date,

      time,

      reason,


      token:
        `A${String(tokenNumber).padStart(3, "0")}`,


      priority,


      status: "Pending",


      createdAt: new Date()



    };





    try {


     const docRef = await addDoc(
  collection(db, "appointments"),
  appointment
);

// Generate QR
const qrImage = await generateQRCode(docRef.id);

// Upload QR to Firebase Storage
const storage = getStorage();

const qrRef = ref(storage, `bookingQR/${docRef.id}.png`);

await uploadString(qrRef, qrImage, "data_url");

const qrUrl = await getDownloadURL(qrRef);

// Save QR URL into Firestore
await updateDoc(doc(db, "appointments", docRef.id), {
  qrUrl,
});




      toast.success(
        "Appointment booked successfully"
      );



      setPatient("");
      setDoctor("");
      setDate("");
      setTime("");
      setReason("");
      setPriority("Normal");



    }

    catch (error) {

      console.log(error);

      toast.error(
        "Booking failed"
      );

    }


  };









  // ===============================
  // UPDATE STATUS
  // ===============================


  const updateStatus = async (id, status) => {


    try {


      await updateDoc(

        doc(db, "appointments", id),

        {

          status

        }

      );



      toast.success(
        `Appointment ${status}`
      );


    }

    catch (error) {

      console.log(error);

    }



  };









  // ===============================
  // DELETE
  // ===============================


  const deleteAppointment = async (id) => {


    const confirmDelete =
      window.confirm(
        "Delete Appointment?"
      );


    if (!confirmDelete)
      return;




    await deleteDoc(

      doc(db, "appointments", id)

    );



    toast.success(
      "Appointment deleted"
    );



  };









  // ===============================
  // SEARCH + SORT
  // ===============================


const filteredAppointments = appointments

.sort(
(a,b)=>
new Date(a.date)-new Date(b.date)
)

.filter((a)=>

(a.patient || "")
.toLowerCase()
.includes(search.toLowerCase())

||

(a.doctor || "")
.toLowerCase()
.includes(search.toLowerCase())

);








  return (

    <div className="
  min-h-screen
  p-6
  bg-gradient-to-br
  from-sky-50
  to-emerald-50
  ">


      <div className="
  max-w-6xl
  mx-auto
  ">





        <h1 className="
  text-4xl
  font-bold
  text-sky-700
  ">

          📅 Appointment Management

        </h1>



        <p className="
  text-gray-600
  mt-2
  ">

          Manage hospital appointments & queue

        </p>







        {/* SEARCH */}


        <div className="
  bg-white
  shadow
  rounded-2xl
  p-4
  mt-6
  ">


          <input

            placeholder="
  Search patient or doctor...
  "

            value={search}

            onChange={
              (e) => setSearch(e.target.value)
            }

            className="
  w-full
  outline-none
  "

          />


        </div>









        {/* BOOKING FORM */}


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
  ">

            Book Appointment

          </h2>





          <div className="
  grid
  md:grid-cols-3
  gap-4
  mt-5
  ">



            <input

              placeholder="Patient Name"

              value={patient}

              onChange={
                e => setPatient(e.target.value)
              }

              className="
  border
  rounded-xl
  p-3
  "

            />





            <select

              value={doctor}

              onChange={
                e => setDoctor(e.target.value)
              }

              className="
  border
  rounded-xl
  p-3
  "

            >


              <option>

                Select Doctor

              </option>


              {

                doctors.map(d => (

                  <option key={d.id}>

                    {d.name}

                  </option>

                ))

              }


            </select>





            <input

              type="date"

              value={date}

              onChange={
                e => setDate(e.target.value)
              }

              className="
  border
  rounded-xl
  p-3
  "

            />





            <input

              type="time"

              value={time}

              onChange={
                e => setTime(e.target.value)
              }

              className="
  border
  rounded-xl
  p-3
  "

            />






            <input

              placeholder="Reason"

              value={reason}

              onChange={
                e => setReason(e.target.value)
              }

              className="
  border
  rounded-xl
  p-3
  "

            />






            <select

              value={priority}

              onChange={
                e => setPriority(e.target.value)
              }

              className="
  border
  rounded-xl
  p-3
  "

            >


              <option>
                Normal
              </option>


              <option>
                Emergency
              </option>


            </select>



          </div>







          <button

            onClick={addAppointment}

            className="
  mt-5
  bg-sky-600
  text-white
  px-6
  py-3
  rounded-xl
  "

          >

            Book Appointment

          </button>





        </div>









        {/* QUEUE */}



        <div className="
  bg-white
  rounded-3xl
  shadow-lg
  mt-8
  overflow-hidden
  ">


          <h2 className="
  text-xl
  font-bold
  p-6
  ">

            🎫 Patient Queue

          </h2>





          {

            filteredAppointments.length === 0 ?

              (

                <p className="
  p-6
  text-gray-500
  ">

                  No appointments

                </p>

              )

              :

              filteredAppointments.map(a => (


                <div

                  key={a.id}

                  className="
  border-t
  p-6
  flex
  justify-between
  "

                >



                  <div>



                    <h3 className="
  text-xl
  font-bold
  ">

                      {a.patient}

                    </h3>



                    <p className="
  text-sky-600
  font-bold
  ">

                   🎫 {a.token || "A000"}
                    </p>




                    <p>
                      📍 Queue Position :
                     {(a.token || "A000").replace("A","")}
                    </p>




                    <p>
                      ⏳ Wait Time :
                     Number((a.token || "A000").replace("A","")) * 5
                      mins
                    </p>



                    <p>
                      👨‍⚕️ {a.doctor}
                    </p>



                    <p>
                      📅 {a.date}
                    </p>



                    <p>
                      ⏰ {a.time}
                    </p>



                    <p>
                      📝 {a.reason}
                    </p>





                    <span
                      className={`
  inline-block
  mt-3
  px-3
  py-1
  rounded-full
  text-white

  ${a.priority === "Emergency"
                          ?
                          "bg-red-500"
                          :
                          "bg-blue-500"
                        }

  `}
                    >

                      {a.priority}

                    </span>




                    <span
                      className="
  ml-3
  bg-yellow-400
  px-3
  py-1
  rounded-full
  "
                    >

                      {a.status}

                    </span>



                  </div>








                  <div className="
  flex
  flex-col
  gap-2
  ">

<div className="flex gap-3">

<button
onClick={()=>
navigate(`/appointment/${a.id}`)
}
className="
bg-sky-600
text-white
px-4
py-2
rounded-lg
"
>
👁 View Details
</button>

</div>

                    <button

                      onClick={() =>
                        updateStatus(a.id, "Approved")
                      }

                      className="
  bg-green-500
  text-white
  px-4
  py-2
  rounded-lg
  "

                    >

                      Approve

                    </button>




                    <button

                      onClick={() =>
                        updateStatus(a.id, "Completed")
                      }

                      className="
  bg-blue-500
  text-white
  px-4
  py-2
  rounded-lg
  "

                    >

                      Complete

                    </button>





                    <button

                      onClick={() =>
                        updateStatus(a.id, "Cancelled")
                      }

                      className="
  bg-gray-600
  text-white
  px-4
  py-2
  rounded-lg
  "

                    >

                      Cancel

                    </button>






                    <button

                      onClick={() =>
                        deleteAppointment(a.id)
                      }

                      className="
  bg-red-500
  text-white
  px-4
  py-2
  rounded-lg
  "

                    >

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


export default Appointments;