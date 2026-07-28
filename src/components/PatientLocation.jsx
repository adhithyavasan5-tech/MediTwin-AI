import { useState } from "react";

function PatientLocation({ onLocation }) {

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getLocation = () => {

    if (!navigator.geolocation) {
      setError("Geolocation not supported");
      return;
    }

    setLoading(true);

    navigator.geolocation.getCurrentPosition(
      (position) => {

        const location = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        };

        console.log("Patient Location:", location);

        onLocation(location);

        setLoading(false);
      },

      () => {
        setError("Location permission denied");
        setLoading(false);
      }

    );

  };


  return (

    <div className="p-4">

      <button
        onClick={getLocation}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg"
      >
        {loading ? "Getting Location..." : "📍 Get My Location"}
      </button>


      {
        error &&
        <p className="text-red-500 mt-2">
          {error}
        </p>
      }

    </div>

  );
}


export default PatientLocation;