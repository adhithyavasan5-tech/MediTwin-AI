import { BrowserRouter, Routes, Route } from "react-router-dom";
import MapPage from "./pages/MapPage";
import DoctorLogin from "./pages/DoctorLogin";
import DoctorDashboard from "./pages/DoctorDashboard";
import PatientProfile from "./pages/PatientProfile";
// Pages Import

import BookingDetails from "./pages/BookingDetails";
import PatientMedicalHistory from "./pages/PatientMedicalHistory";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import PatientDashboard from "./pages/PatientDashboard";
import Dashboard from "./pages/Dashboard";
import Patients from "./pages/Patients";
import Doctors from "./pages/Doctors";
import Appointments from "./pages/Appointments";
import AppointmentDetails from "./pages/AppointmentDetails";
import PatientLogin from "./pages/PatientLogin";
import BookAppointment from "./pages/BookAppointment";
import DoctorNotes from "./pages/DoctorNotes";
import Consultation from "./pages/Consultation";
import Reports from "./pages/Reports";
import RiskPrediction from "./pages/RiskPrediction";
import PatientNotes from "./pages/PatientNotes";
import AIHealth from "./pages/AIHealth";
import Notifications from "./pages/Notifications";
import DoctorRegister from "./pages/DoctorRegister";
import PatientRegister from "./pages/PatientRegister";
import ProtectedRoute from "./routes/ProtectedRoute";
import AIChat from "./pages/AIChat";
function App() {


return (
  <BrowserRouter>
    <Routes>
      <Route
  path="/patient-profile"
  element={
    <ProtectedRoute allowedRole="patient">
      <PatientProfile />
    </ProtectedRoute>
  }
/>


      {/* Home */}
      <Route path="/" element={<Home />} />

      {/* Auth */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/patient-login" element={<PatientLogin />} />
      <Route path="/doctor-login" element={<DoctorLogin />} />

      {/* Register */}
      <Route path="/doctor-register" element={<DoctorRegister />} />
      <Route path="/patient-register" element={<PatientRegister />} />

      {/* Admin */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute allowedRole="admin">
            <Dashboard />
          </ProtectedRoute>
        }
      />
<Route
  path="/book-appointment"
  element={<BookAppointment />}
/>
      <Route
        path="/patients"
        element={
          <ProtectedRoute allowedRole="admin">
            <Patients />
          </ProtectedRoute>
        }
      />

      <Route
        path="/doctors"
        element={
          <ProtectedRoute allowedRole="admin">
            <Doctors />
          </ProtectedRoute>
        }
      />

      <Route
        path="/appointments"
        element={
          <ProtectedRoute allowedRole="admin">
            <Appointments />
          </ProtectedRoute>
        }
      />

      <Route
        path="/reports"
        element={
          <ProtectedRoute allowedRole="admin">
            <Reports />
          </ProtectedRoute>
        }
      />

      <Route
        path="/consultation"
        element={
          <ProtectedRoute allowedRole="admin">
            <Consultation />
          </ProtectedRoute>
        }
      />

      <Route
        path="/risk-prediction"
        element={
          <ProtectedRoute allowedRole="admin">
            <RiskPrediction />
          </ProtectedRoute>
        }
      />

      <Route
        path="/hospital-map"
        element={
          <ProtectedRoute allowedRole="admin">
            <MapPage />
          </ProtectedRoute>
        }
      />

      {/* Doctor */}
      <Route
        path="/doctor-dashboard"
        element={
          <ProtectedRoute allowedRole="doctor">
            <DoctorDashboard />
          </ProtectedRoute>
        }
      />

      {/* Patient */}
      <Route
        path="/patient-dashboard"
        element={
          <ProtectedRoute allowedRole="patient">
            <PatientDashboard />
          </ProtectedRoute>
        }
      />

    </Routes>
  </BrowserRouter>
);

}


export default App;