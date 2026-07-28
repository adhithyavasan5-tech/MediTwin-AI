import HomeNavbar from "../components/HomeNavbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import About from "../components/About";
import Stats from "../components/Stats";
import Testimonials from "../components/Testimonials";
import AIFeatures from "../components/AIFeatures";
import Languages from "../components/Languages";
import Partners from "../components/Partners";
import DigitalTwin from "../components/DigitalTwin";
import Workflow from "../components/Workflow";

import { Link } from "react-router-dom";


function Home() {

  return (

    <>

      <HomeNavbar />


      {/* Hero Section */}

      <Hero />


      {/* Login Portals */}

      <section className="py-10 bg-sky-50">

        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-3xl font-bold text-center text-sky-700">
            Access MediTwin AI
          </h2>

          <p className="text-center text-gray-600 mt-2">
            Choose your healthcare portal
          </p>


          <div className="grid md:grid-cols-3 gap-6 mt-8">


            {/* Patient */}

            <div className="bg-white rounded-3xl shadow-lg p-6 text-center">

              <div className="text-5xl">
                👤
              </div>

              <h3 className="text-xl font-bold mt-4">
                Patient Portal
              </h3>

              <p className="text-gray-500 mt-2">
                Book appointments, track queue and view medical history.
              </p>


              <Link

                to="/patient-login"

                className="inline-block mt-5 bg-green-600 text-white px-6 py-3 rounded-xl"

              >

                Patient Login

              </Link>


            </div>




            {/* Doctor */}

            <div className="bg-white rounded-3xl shadow-lg p-6 text-center">

              <div className="text-5xl">
                👨‍⚕️
              </div>


              <h3 className="text-xl font-bold mt-4">
                Doctor Portal
              </h3>


              <p className="text-gray-500 mt-2">
                Manage patients, consultation and prescriptions.
              </p>


              <Link

                to="/doctor-login"

                className="inline-block mt-5 bg-purple-600 text-white px-6 py-3 rounded-xl"

              >

                Doctor Login

              </Link>


            </div>





            {/* Admin */}

            <div className="bg-white rounded-3xl shadow-lg p-6 text-center">


              <div className="text-5xl">
                🏥
              </div>


              <h3 className="text-xl font-bold mt-4">
                Admin Portal
              </h3>


              <p className="text-gray-500 mt-2">
                Control hospital operations and AI monitoring.
              </p>


              <Link

                to="/login"

                className="inline-block mt-5 bg-blue-600 text-white px-6 py-3 rounded-xl"

              >

                Admin Login

              </Link>


            </div>



          </div>


        </div>


      </section>





      <Features />

      <About />

      <Stats />

      <Testimonials />

      <AIFeatures />

      <Languages />

      <Partners />

      <DigitalTwin />

      <Workflow />


    </>

  );

}


export default Home;