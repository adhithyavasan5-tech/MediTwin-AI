import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import { createUserWithEmailAndPassword } from "firebase/auth";

import { doc, setDoc } from "firebase/firestore";

import { auth, db } from "../firebase";

import { toast } from "react-toastify";

function PatientRegister() {

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    age: "",
    gender: "",
    bloodGroup: "",
    address: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const registerPatient = async () => {

    if (
      !form.name ||
      !form.email ||
      !form.password ||
      !form.confirmPassword
    ) {
      toast.warning("Please fill all required fields");
      return;
    }

    if (form.password !== form.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    if (form.phone && form.phone.length !== 10) {
      toast.error("Enter valid mobile number");
      return;
    }

    if (form.age && (Number(form.age) < 1 || Number(form.age) > 120)) {
      toast.error("Invalid age");
      return;
    }

   try {

  setLoading(true);

  // Create Authentication Account
  const result = await createUserWithEmailAndPassword(
    auth,
    form.email.trim(),
    form.password
  );

  const user = result.user;

  // Save Patient Profile in Firestore
  await setDoc(
    doc(db, "patients", user.uid),
    {
      uid: user.uid,
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.replace(/\s/g, ""),
      age: form.age,
      gender: form.gender,
      bloodGroup: form.bloodGroup,
      address: form.address.trim(),
      role: "patient",
      createdAt: new Date(),
      updatedAt: new Date()
    }
  );

  toast.success("Account Created Successfully 🎉");

  navigate("/patient-login");

} catch (error) {

  console.log(error);

  switch (error.code) {

    case "auth/email-already-in-use":
      toast.error("Email already exists");
      break;

    case "auth/invalid-email":
      toast.error("Invalid email address");
      break;

    case "auth/weak-password":
      toast.error("Password should be at least 6 characters");
      break;

    default:
      toast.error(error.message);
  }

} finally {

  setLoading(false);

}
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-emerald-50 flex items-center justify-center p-6">

      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-xl p-8">

        <div className="text-center mb-8">

          <div className="text-5xl">🏥</div>

          <h1 className="text-3xl font-bold text-blue-700 mt-3">
            MediTwin AI
          </h1>

          <p className="text-gray-500 mt-2">
            Patient Registration
          </p>

        </div>

        <div className="grid md:grid-cols-2 gap-4">

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            className="border rounded-xl p-3"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="border rounded-xl p-3"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className="border rounded-xl p-3"
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={form.confirmPassword}
            onChange={handleChange}
            className="border rounded-xl p-3"
          />

          <input
            type="text"
            name="phone"
            placeholder="Mobile Number"
            value={form.phone}
            onChange={handleChange}
            className="border rounded-xl p-3"
          />

          <input
            type="number"
            name="age"
            placeholder="Age"
            value={form.age}
            onChange={handleChange}
            className="border rounded-xl p-3"
          />

          <select
            name="gender"
            value={form.gender}
            onChange={handleChange}
            className="border rounded-xl p-3"
          >
            <option value="">Select Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>

          <select
            name="bloodGroup"
            value={form.bloodGroup}
            onChange={handleChange}
            className="border rounded-xl p-3"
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

          <textarea
            name="address"
            placeholder="Address"
            value={form.address}
            onChange={handleChange}
            className="border rounded-xl p-3 md:col-span-2"
            rows={3}
          />

          <button
            onClick={registerPatient}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-3 md:col-span-2"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

        </div>

        <p className="text-center mt-6 text-gray-600">
          Already have an account?{" "}
          <Link
            to="/patient-login"
            className="text-blue-600 font-semibold"
          >
            Login
          </Link>
        </p>

      </div>

    </div>
  );
}

export default PatientRegister;