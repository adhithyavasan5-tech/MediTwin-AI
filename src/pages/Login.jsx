import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { signInWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../firebase";

import { doc, getDoc } from "firebase/firestore";
function Login() {

  const navigate = useNavigate();


  const [showPassword, setShowPassword] = useState(false);

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [error, setError] = useState("");

  const [loading, setLoading] = useState(false);



  const handleLogin = async (e) => {

    e.preventDefault();

    setError("");



    if (!email || !password) {

      setError("Please fill all fields");

      return;

    }



    setLoading(true);



    try {


    const userCredential = await signInWithEmailAndPassword(
  auth,
  email,
  password
);


const user = userCredential.user;


// Get user role from Firestore

const userRef = doc(
  db,
  "users",
  user.uid
);


const userSnap = await getDoc(userRef);



if(userSnap.exists()){


  const role = userSnap.data().role;


  console.log("User Role:", role);



  if(role === "admin"){

    navigate("/dashboard");

  }


  else if(role === "doctor"){

    navigate("/doctor-dashboard");

  }


  else if(role === "patient"){

    navigate("/patient-dashboard");

  }


  else{

    setError("Role not found");

  }


}
else{

  setError("User profile not found");

}
    }


    catch (error) {


      setError(error.message);


    }


    finally {


      setLoading(false);


    }


  };





  return (

    <div className="
      min-h-screen
      bg-gradient-to-br
      from-sky-100
      via-white
      to-emerald-100
      flex
      items-center
      justify-center
      px-4
      py-10
    ">


      <div className="
        max-w-6xl
        w-full
        bg-white
        rounded-3xl
        shadow-2xl
        overflow-hidden
        grid
        lg:grid-cols-2
      ">


        {/* Left Side */}

        <div className="
          hidden
          lg:flex
          flex-col
          justify-center
          items-center
          bg-sky-600
          text-white
          p-12
        ">


          <div className="text-8xl">
            🏥
          </div>


          <h1 className="
            text-4xl
            font-bold
            mt-8
          ">
            MediTwin AI
          </h1>


          <p className="
            mt-5
            text-center
            text-lg
          ">
            Smart Hospital Digital Twin Platform
          </p>


        </div>





        {/* Right Side */}


        <div className="
          p-8
          sm:p-12
        ">


          <h2 className="
            text-3xl
            font-bold
            text-sky-700
          ">
            Welcome Back
          </h2>


          <p className="
            text-gray-600
            mt-2
          ">
            Sign in to continue
          </p>





          <form
            onSubmit={handleLogin}
            className="
              mt-8
              space-y-6
            "
          >



            {/* Email */}


            <div>

              <label className="
                block
                mb-2
                font-medium
              ">
                Email
              </label>


              <input

                type="email"

                value={email}

                onChange={(e)=>
                  setEmail(e.target.value)
                }

                placeholder="Enter your email"

                className="
                  w-full
                  border
                  rounded-xl
                  px-4
                  py-3
                  focus:outline-none
                  focus:ring-2
                  focus:ring-sky-500
                "

              />


            </div>





            {/* Password */}


            <div>

              <label className="
                block
                mb-2
                font-medium
              ">
                Password
              </label>


              <div className="
                flex
                border
                rounded-xl
                overflow-hidden
              ">


                <input

                  type={
                    showPassword
                    ? "text"
                    : "password"
                  }


                  value={password}


                  onChange={(e)=>
                    setPassword(e.target.value)
                  }


                  placeholder="Enter password"


                  className="
                    flex-1
                    px-4
                    py-3
                    outline-none
                  "

                />



                <button

                  type="button"

                  onClick={() =>
                    setShowPassword(!showPassword)
                  }

                  className="
                    px-4
                    bg-gray-100
                  "

                >

                  {
                    showPassword
                    ?
                    "🙈"
                    :
                    "👁️"
                  }


                </button>


              </div>


            </div>






            {/* Remember */}


            <div className="
              flex
              justify-between
              items-center
              text-sm
            ">


              <label className="
                flex
                items-center
                gap-2
              ">

                <input type="checkbox"/>

                Remember me

              </label>



              <a
                href="#"
                className="text-sky-600"
              >
                Forgot Password?
              </a>


            </div>






            {/* Error */}


            {
              error && (

                <p className="
                  text-red-500
                  text-sm
                ">
                  {error}
                </p>

              )
            }







            {/* Login Button */}


            <button

              type="submit"

              className="
                w-full
                bg-sky-600
                hover:bg-sky-700
                text-white
                py-3
                rounded-xl
                font-semibold
                transition
              "

            >

              {
                loading
                ?
                "Signing in..."
                :
                "Login"
              }


            </button>



          </form>



        </div>



      </div>



    </div>

  );

}


export default Login;