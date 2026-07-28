import { useState, useEffect } from "react";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import { toast } from "react-toastify";
import {
    HiPlus,
    HiSearch,
    HiEye,
    HiTrash,
    HiPencil,
    HiDownload,
    HiUpload,
    HiUserGroup,
    HiUser,
    HiCalendar
} from "react-icons/hi";
import {
    collection,
    addDoc,
    getDocs,
    deleteDoc,
    updateDoc,
    doc,
    serverTimestamp
} from "firebase/firestore";
import { db } from "../firebase";

function Patients() {
    const [patients, setPatients] = useState([]);

    // Form inputs for creating a patient
    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [gender, setGender] = useState("");
    const [phone, setPhone] = useState("");
    const [bloodGroup, setBloodGroup] = useState("");
    const [address, setAddress] = useState("");
    const [disease, setDisease] = useState("");
    const [history, setHistory] = useState("");
    const [doctor, setDoctor] = useState("");
    const [appointment, setAppointment] = useState("");
    const [emergencyContact, setEmergencyContact] = useState("");

    // Modal State
    const [selectedPatient, setSelectedPatient] = useState(null);

    // Search & Pagination State
    const [search, setSearch] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const patientsPerPage = 10;

    // Edit State
    const [editId, setEditId] = useState(null);
    const [editName, setEditName] = useState("");
    const [editAge, setEditAge] = useState("");
    const [editGender, setEditGender] = useState("");
    const [editPhone, setEditPhone] = useState("");
    const [editBloodGroup, setEditBloodGroup] = useState("");
    const [editAddress, setEditAddress] = useState("");
    const [editDisease, setEditDisease] = useState("");
    const [editHistory, setEditHistory] = useState("");
    const [editDoctor, setEditDoctor] = useState("");
    const [editAppointment, setEditAppointment] = useState("");
    const [editEmergencyContact, setEditEmergencyContact] = useState("");

    useEffect(() => {
        fetchPatients();
    }, []);

    // Reset pagination when searching
    useEffect(() => {
        setCurrentPage(1);
    }, [search]);

    const fetchPatients = async () => {
        try {
            const querySnapshot = await getDocs(collection(db, "patients"));
            const patientData = querySnapshot.docs.map((item) => ({
                id: item.id,
                ...item.data(),
            }));
            setPatients(patientData);
        } catch (error) {
            console.error("Error fetching patients:", error);
        }
    };

    const viewPatient = (patient) => {
        setSelectedPatient(patient);
    };

    const addPatient = async () => {
        if (!name || !age || !disease) {
            alert("Please fill required fields (Name, Age, Disease)");
            return;
        }

        try {
            await addDoc(collection(db, "patients"), {
                name,
                age,
                gender,
                phone,
                bloodGroup,
                address,
                disease,
                history,
                doctor,
                appointment,
                emergencyContact,
                createdAt: serverTimestamp(),
            });
toast.success("Patient Added Successfully");

            // Clear form
            setName("");
            setAge("");
            setGender("");
            setPhone("");
            setBloodGroup("");
            setAddress("");
            setDisease("");
            setHistory("");
            setDoctor("");
            setAppointment("");
            setEmergencyContact("");

            fetchPatients();
        } catch (error) {
            console.error("Error adding patient:", error);
        }
    };

    const deletePatient = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this patient?"
        );

        if (!confirmDelete) return;

        try {
            await deleteDoc(doc(db, "patients", id));
            setPatients(patients.filter((patient) => patient.id !== id));
            toast.success("Patient deleted successfully");
        } catch (error) {
            console.error(error);
           toast.error("Failed to delete patient");
        }
    };

    const startEdit = (patient) => {
        setEditId(patient.id);
        setEditName(patient.name);
        setEditAge(patient.age);
        setEditGender(patient.gender || "");
        setEditPhone(patient.phone || "");
        setEditBloodGroup(patient.bloodGroup || "");
        setEditAddress(patient.address || "");
        setEditDisease(patient.disease || "");
        setEditHistory(patient.history || "");
        setEditDoctor(patient.doctor || "");
        setEditAppointment(patient.appointment || "");
        setEditEmergencyContact(patient.emergencyContact || "");
    };

    const savePatient = async () => {
        if (!editName || !editAge || !editDisease) {
          toast.warning("Please fill all required fields");
            return;
        }

        const updatedFields = {
            name: editName,
            age: editAge,
            gender: editGender,
            phone: editPhone,
            bloodGroup: editBloodGroup,
            address: editAddress,
            disease: editDisease,
            history: editHistory,
            doctor: editDoctor,
            appointment: editAppointment,
            emergencyContact: editEmergencyContact,
        };

        try {
            await updateDoc(doc(db, "patients", editId), updatedFields);

            setPatients(
                patients.map((patient) =>
                    patient.id === editId
                        ? { ...patient, ...updatedFields }
                        : patient
                )
            );

            setEditId(null);
        toast.success("Patient updated successfully");
        } catch (error) {
            console.error(error);
           toast.error("Failed to update patient");
        }
    };

    const exportToExcel = () => {
        const worksheet = XLSX.utils.json_to_sheet(
            patients.map((patient) => ({
                Name: patient.name,
                Age: patient.age,
                Gender: patient.gender,
                Phone: patient.phone,
                "Blood Group": patient.bloodGroup,
                Address: patient.address,
                Disease: patient.disease,
                Doctor: patient.doctor,
                Appointment: patient.appointment,
            }))
        );

        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Patients");

        const excelBuffer = XLSX.write(workbook, {
            bookType: "xlsx",
            type: "array",
        });

        const data = new Blob([excelBuffer], {
            type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        });

        saveAs(data, "Patients.xlsx");
    };

    const importFromExcel = async (event) => {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = async (e) => {
            const data = new Uint8Array(e.target.result);
            const workbook = XLSX.read(data, { type: "array" });
            const sheet = workbook.Sheets[workbook.SheetNames[0]];
            const jsonData = XLSX.utils.sheet_to_json(sheet);

            try {
                for (const item of jsonData) {
                    const patient = {
                        name: item.Name || "",
                        age: item.Age || "",
                        disease: item.Disease || "",
                        createdAt: new Date(),
                    };

                    await addDoc(collection(db, "patients"), patient);
                }

                toast.success("Patients imported successfully");
                fetchPatients();
            } catch (error) {
                console.error(error);
                toast.error("Import failed");
            }
        };

        reader.readAsArrayBuffer(file);
    };

    const filteredPatients = patients.filter((patient) =>
        patient.name?.toLowerCase().includes(search.toLowerCase())
    );

    const indexOfLastPatient = currentPage * patientsPerPage;
    const indexOfFirstPatient = indexOfLastPatient - patientsPerPage;
    const currentPatients = filteredPatients.slice(
        indexOfFirstPatient,
        indexOfLastPatient
    );
    const totalPages = Math.ceil(filteredPatients.length / patientsPerPage);

    return (
        <div className="min-h-screen bg-gradient-to-br from-sky-50 to-emerald-50 p-6">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-4xl font-bold text-sky-700">
                    👨‍⚕️ Patient Management
                </h1>
                <p className="text-gray-600 mt-2">
                    Manage hospital patients with Firebase
                </p>

                {/* Total Patients Card */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">

                    <div className="bg-gradient-to-r from-sky-500 to-sky-700 text-white rounded-3xl shadow-xl p-6">
                        <HiUserGroup className="text-5xl mb-3" />
                        <h3 className="text-lg">Total Patients</h3>
                        <p className="text-4xl font-bold mt-2">
                            {patients.length}
                        </p>
                    </div>

                    <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-3xl shadow-xl p-6">
                        <HiUser className="text-5xl mb-3" />
                        <h3 className="text-lg">Male Patients</h3>
                        <p className="text-4xl font-bold mt-2">
                            {patients.filter((p) => p.gender === "Male").length}
                        </p>
                    </div>

                    <div className="bg-gradient-to-r from-pink-500 to-rose-600 text-white rounded-3xl shadow-xl p-6">
                        <HiUser className="text-5xl mb-3" />
                        <h3 className="text-lg">Female Patients</h3>
                        <p className="text-4xl font-bold mt-2">
                            {patients.filter((p) => p.gender === "Female").length}
                        </p>
                    </div>

                    <div className="bg-gradient-to-r from-emerald-500 to-green-700 text-white rounded-3xl shadow-xl p-6">
                        <HiCalendar className="text-5xl mb-3" />
                        <h3 className="text-lg">Appointments</h3>
                        <p className="text-4xl font-bold mt-2">
                            {patients.filter((p) => p.appointment).length}
                        </p>
                    </div>

                </div>

                {/* View Patient Modal */}
                {selectedPatient && (
                    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
                        <div className="bg-white rounded-3xl p-8 w-full max-w-md shadow-xl max-h-[90vh] overflow-y-auto">
                            <h2 className="text-2xl font-bold text-sky-700 mb-5">
                                🏥 Patient Profile
                            </h2>

                            <div className="space-y-3 text-gray-700">
                                <p><b>👤 Name:</b> {selectedPatient.name}</p>
                                <p><b>🎂 Age:</b> {selectedPatient.age}</p>
                                <p><b>⚥ Gender:</b> {selectedPatient.gender || "Not Added"}</p>
                                <p><b>📞 Phone:</b> {selectedPatient.phone || "Not Added"}</p>
                                <p><b>🏠 Address:</b> {selectedPatient.address || "Not Added"}</p>

                                <hr />

                                <h3 className="font-bold text-lg text-red-600">
                                    🩺 Medical Information
                                </h3>
                                <p><b>🩸 Blood Group:</b> {selectedPatient.bloodGroup || "Not Added"}</p>
                                <p><b>🦠 Disease:</b> {selectedPatient.disease}</p>
                                <p><b>📋 Medical History:</b><br />{selectedPatient.history || "No History"}</p>

                                <hr />

                                <h3 className="font-bold text-lg text-green-600">
                                    👨‍⚕️ Doctor Details
                                </h3>
                                <p><b>Doctor:</b> {selectedPatient.doctor || "Not Assigned"}</p>
                                <p><b>📅 Appointment:</b> {selectedPatient.appointment || "No Date"}</p>

                                <hr />

                                <p><b>🚨 Emergency Contact:</b> {selectedPatient.emergencyContact || "Not Added"}</p>
                            </div>

                            <button
                                onClick={() => setSelectedPatient(null)}
                                className="mt-6 w-full bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-xl transition-colors"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                )}

                {/* Add Patient Form */}
                <div className="bg-white rounded-3xl shadow-lg p-6 mt-8">
                    <h2 className="text-xl font-bold">Add New Patient</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-5">
                        <input
                            placeholder="👤 Patient Name *"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="border rounded-xl px-4 py-3"
                        />

                        <input
                            type="number"
                            placeholder="🎂 Age *"
                            value={age}
                            onChange={(e) => setAge(e.target.value)}
                            className="border rounded-xl px-4 py-3"
                        />

                        <select
                            value={gender}
                            onChange={(e) => setGender(e.target.value)}
                            className="border rounded-xl px-4 py-3"
                        >
                            <option value="">⚥ Select Gender</option>
                            <option>Male</option>
                            <option>Female</option>
                            <option>Other</option>
                        </select>

                        <input
                            type="tel"
                            placeholder="📞 Phone Number"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="border rounded-xl px-4 py-3"
                        />

                        <select
                            value={bloodGroup}
                            onChange={(e) => setBloodGroup(e.target.value)}
                            className="border rounded-xl px-4 py-3"
                        >
                            <option value="">🩸 Blood Group</option>
                            <option>A+</option>
                            <option>A-</option>
                            <option>B+</option>
                            <option>B-</option>
                            <option>O+</option>
                            <option>O-</option>
                            <option>AB+</option>
                            <option>AB-</option>
                        </select>

                        <input
                            placeholder="🏠 Address"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            className="border rounded-xl px-4 py-3"
                        />

                        <input
                            placeholder="🦠 Disease / Problem *"
                            value={disease}
                            onChange={(e) => setDisease(e.target.value)}
                            className="border rounded-xl px-4 py-3"
                        />

                        <textarea
                            rows={3}
                            placeholder="📋 Medical History"
                            value={history}
                            onChange={(e) => setHistory(e.target.value)}
                            className="border rounded-xl px-4 py-3 lg:col-span-3 resize-none"
                        />

                        <input
                            placeholder="👨‍⚕️ Assigned Doctor"
                            value={doctor}
                            onChange={(e) => setDoctor(e.target.value)}
                            className="border rounded-xl px-4 py-3"
                        />

                        <input
                            type="date"
                            value={appointment}
                            onChange={(e) => setAppointment(e.target.value)}
                            className="border rounded-xl px-4 py-3"
                        />

                        <input
                            placeholder="🚨 Emergency Contact"
                            value={emergencyContact}
                            onChange={(e) => setEmergencyContact(e.target.value)}
                            className="border rounded-xl px-4 py-3"
                        />

                        <button
                            onClick={addPatient}
                            className="bg-sky-600 hover:bg-sky-700 text-white rounded-xl px-4 py-3 flex items-center justify-center gap-2 lg:col-span-3 transition-colors"
                        >
                            <HiPlus />
                            Add Patient
                        </button>
                    </div>
                </div>

                {/* Search Bar & Export Controls */}
                <div className="bg-white rounded-3xl shadow mt-6 p-5 flex flex-col md:flex-row items-center gap-3">
                    <div className="flex items-center gap-3 flex-1 w-full">
                        <HiSearch className="text-2xl text-sky-600" />
                        <input
                            placeholder="Search patient..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="flex-1 outline-none"
                        />
                    </div>

                    <div className="flex gap-3 w-full md:w-auto">
                        <button
                            onClick={exportToExcel}
                            className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-xl flex-1 md:flex-none transition-colors"
                        >
                            Export Excel
                        </button>

                        <label className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl cursor-pointer flex-1 md:flex-none text-center transition-colors">
                            Import Excel
                            <input
                                type="file"
                                accept=".xlsx,.xls"
                                onChange={importFromExcel}
                                className="hidden"
                            />
                        </label>
                    </div>
                </div>

                {/* Patient List */}
                <div className="bg-white rounded-3xl shadow-lg mt-6 overflow-hidden">
                    <h2 className="text-xl font-bold p-6">Patient List</h2>

                    {filteredPatients.length === 0 ? (
                        <p className="p-6 text-gray-500">No patients found</p>
                    ) : (
                        currentPatients.map((patient) => (
                            <div
                                key={patient.id}
                                className="flex flex-col md:flex-row justify-between items-start md:items-center border-t p-6 gap-4"
                            >
                                <div className="w-full md:w-auto">
                                    {editId === patient.id ? (
                                        <div className="grid md:grid-cols-2 gap-3 w-full">
                                            <input
                                                className="border rounded-lg px-3 py-2"
                                                value={editName}
                                                placeholder="Patient Name"
                                                onChange={(e) => setEditName(e.target.value)}
                                            />

                                            <input
                                                className="border rounded-lg px-3 py-2"
                                                type="number"
                                                value={editAge}
                                                placeholder="Age"
                                                onChange={(e) => setEditAge(e.target.value)}
                                            />

                                            <select
                                                className="border rounded-lg px-3 py-2"
                                                value={editGender}
                                                onChange={(e) => setEditGender(e.target.value)}
                                            >
                                                <option value="">Select Gender</option>
                                                <option>Male</option>
                                                <option>Female</option>
                                                <option>Other</option>
                                            </select>

                                            <input
                                                className="border rounded-lg px-3 py-2"
                                                value={editPhone}
                                                placeholder="Phone Number"
                                                onChange={(e) => setEditPhone(e.target.value)}
                                            />

                                            <select
                                                className="border rounded-lg px-3 py-2"
                                                value={editBloodGroup}
                                                onChange={(e) => setEditBloodGroup(e.target.value)}
                                            >
                                                <option value="">Blood Group</option>
                                                <option>A+</option>
                                                <option>A-</option>
                                                <option>B+</option>
                                                <option>B-</option>
                                                <option>O+</option>
                                                <option>O-</option>
                                                <option>AB+</option>
                                                <option>AB-</option>
                                            </select>

                                            <input
                                                className="border rounded-lg px-3 py-2"
                                                value={editAddress}
                                                placeholder="Address"
                                                onChange={(e) => setEditAddress(e.target.value)}
                                            />

                                            <input
                                                className="border rounded-lg px-3 py-2"
                                                value={editDisease}
                                                placeholder="Disease"
                                                onChange={(e) => setEditDisease(e.target.value)}
                                            />

                                            <textarea
                                                className="border rounded-lg px-3 py-2 md:col-span-2"
                                                value={editHistory}
                                                placeholder="Medical History"
                                                onChange={(e) => setEditHistory(e.target.value)}
                                            />

                                            <input
                                                className="border rounded-lg px-3 py-2"
                                                value={editDoctor}
                                                placeholder="Assigned Doctor"
                                                onChange={(e) => setEditDoctor(e.target.value)}
                                            />

                                            <input
                                                className="border rounded-lg px-3 py-2"
                                                type="date"
                                                value={editAppointment}
                                                onChange={(e) => setEditAppointment(e.target.value)}
                                            />

                                            <input
                                                className="border rounded-lg px-3 py-2"
                                                value={editEmergencyContact}
                                                placeholder="Emergency Contact"
                                                onChange={(e) => setEditEmergencyContact(e.target.value)}
                                            />
                                        </div>
                                    ) : (
                                        <>
                                            <h3 className="text-xl font-bold text-sky-700">
                                                👤 {patient.name}
                                            </h3>

                                            <div className="grid grid-cols-2 gap-2 mt-3 text-sm">
                                                <p>🎂 Age: {patient.age}</p>
                                                <p>⚥ Gender: {patient.gender || "N/A"}</p>
                                                <p>🩸 Blood: {patient.bloodGroup || "N/A"}</p>
                                                <p>🦠 Disease: {patient.disease}</p>
                                                <p>👨‍⚕️ Doctor: {patient.doctor || "Not Assigned"}</p>
                                                <p>📅 Date: {patient.appointment || "Not Set"}</p>
                                            </div>
                                        </>
                                    )}
                                </div>

                                <div className="flex gap-3">
                                    {editId === patient.id ? (
                                        <>
                                            <button
                                                onClick={savePatient}
                                                className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg"
                                            >
                                                Save
                                            </button>

                                            <button
                                                onClick={() => setEditId(null)}
                                                className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg"
                                            >
                                                Cancel
                                            </button>
                                        </>
                                    ) : (
                                        <>
                                            <button
                                                onClick={() => startEdit(patient)}
                                                className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg"
                                            >
                                                Edit
                                            </button>

                                            <button
                                                onClick={() => deletePatient(patient.id)}
                                                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
                                            >
                                                <HiTrash />
                                                Delete
                                            </button>
                                        </>
                                    )}

                                    <button
                                        onClick={() => viewPatient(patient)}
                                        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg"
                                    >
                                        <HiEye />
                                    </button>
                                </div>
                            </div>
                        ))
                    )}

                    {/* Pagination */}
                    <div className="flex justify-center items-center gap-4 p-6 border-t">
                        <button
                            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                            disabled={currentPage === 1}
                            className="bg-sky-600 text-white px-4 py-2 rounded-lg disabled:opacity-50"
                        >
                            Previous
                        </button>

                        <span className="font-semibold">
                            Page {currentPage} of {totalPages || 1}
                        </span>

                        <button
                            onClick={() =>
                                setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                            }
                            disabled={currentPage === totalPages || totalPages === 0}
                            className="bg-sky-600 text-white px-4 py-2 rounded-lg disabled:opacity-50"
                        >
                            Next
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Patients;