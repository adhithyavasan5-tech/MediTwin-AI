import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";

export default function BookingDetails() {
  const { bookingId } = useParams();
  const [booking, setBooking] = useState(null);

  useEffect(() => {
    const loadBooking = async () => {
      const snap = await getDoc(doc(db, "appointments", bookingId));

      if (snap.exists()) {
        setBooking(snap.data());
      }
    };

    loadBooking();
  }, [bookingId]);

  if (!booking) return <h2>Loading...</h2>;

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold">🏥 Booking Details</h1>

      <p>👤 {booking.patient}</p>
      <p>👨‍⚕️ {booking.doctor}</p>
      <p>📅 {booking.date}</p>
      <p>⏰ {booking.time}</p>
      <p>🎫 {booking.token}</p>
      <p>📌 {booking.status}</p>
    </div>
  );
}