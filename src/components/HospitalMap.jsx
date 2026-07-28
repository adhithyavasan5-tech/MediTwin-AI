import { useState } from "react";
import Map, { Marker } from "react-map-gl/maplibre";
import "maplibre-gl/dist/maplibre-gl.css";

import PatientLocation from "./PatientLocation";


function HospitalMap() {

  const [patientLocation, setPatientLocation] = useState(null);


  return (

    <div style={{height:"100vh"}}>

      <h1>
        🏥 MediTwin AI Hospital Map
      </h1>


      <PatientLocation
        onLocation={(location)=>{
          setPatientLocation(location);
        }}
      />


      <Map

        initialViewState={{
          longitude:76.9558,
          latitude:11.0168,
          zoom:12
        }}

        style={{
          width:"100%",
          height:"600px"
        }}

        mapStyle="https://tiles.openfreemap.org/styles/bright"

      >

        {/* Hospital */}

        <Marker
          longitude={76.9558}
          latitude={11.0168}
          anchor="bottom"
        >

          <div style={{fontSize:"35px"}}>
            🏥
          </div>

        </Marker>


        {/* Patient */}

        {
          patientLocation && (

            <Marker
              longitude={patientLocation.longitude}
              latitude={patientLocation.latitude}
              anchor="bottom"
            >

              <div style={{fontSize:"35px"}}>
                📍
              </div>

            </Marker>

          )
        }


      </Map>


    </div>

  )
}


export default HospitalMap;