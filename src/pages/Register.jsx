import { useState } from "react";

import { createUserWithEmailAndPassword } from "firebase/auth";

import { auth, db } from "../firebase";
import {
  doc,
  setDoc,
  serverTimestamp
} from "firebase/firestore";

function Register() {

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const [loading, setLoading] = useState(false);



  const handleRegister = async (e) => {

    e.preventDefault();

    setError("");



    if (!email || !password) {

      setError("Please fill all fields");

      return;

    }



    setLoading(true);



    try {


      const userCredential =
        await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );


      const user = userCredential.user;


      // Save Patient Data

      await setDoc(

        doc(db, "patients", user.uid),

        {

          uid: user.uid,

          name: name,

          email: email,

          phone: phone,

          createdAt: serverTimestamp()

        }

      );

      alert("Account Created Successfully");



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
      to-emerald-100
      flex
      items-center
      justify-center
      px-4
    ">


      <div className="
        bg-white
        p-8
        rounded-3xl
        shadow-xl
        w-full
        max-w-md
      ">


        <h1 className="
          text-3xl
          font-bold
          text-sky-600
        ">
          Create Account
        </h1>


        <p className="text-gray-600 mt-2">
          Join MediTwin AI
        </p>



        <form
          onSubmit={handleRegister}
          className="mt-6 space-y-5"
        >

          <input

            type="text"

            placeholder="Full Name"

            value={name}

            onChange={(e) =>
              setName(e.target.value)
            }

            className="
w-full
border
rounded-xl
px-4
py-3
"

          />
          <input

            type="email"

            placeholder="Email"

            value={email}

            onChange={(e) =>
              setEmail(e.target.value)
            }

            className="
              w-full
              border
              rounded-xl
              px-4
              py-3
            "

          />
          <input

            type="tel"

            placeholder="WhatsApp Number (+91xxxxxxxxxx)"

            value={phone}

            onChange={(e) =>
              setPhone(e.target.value)
            }

            className="
w-full
border
rounded-xl
px-4
py-3
"

          />


          <input

            type="password"

            placeholder="Password"

            value={password}

            onChange={(e) =>
              setPassword(e.target.value)
            }

            className="
              w-full
              border
              rounded-xl
              px-4
              py-3
            "

          />



          {
            error &&

            <p className="text-red-500 text-sm">
              {error}
            </p>

          }



          <button

            className="
              w-full
              bg-sky-600
              text-white
              py-3
              rounded-xl
              font-semibold
            "

          >

            {
              loading
                ?
                "Creating..."
                :
                "Register"
            }

          </button>



        </form>


      </div>


    </div>

  );

}


export default Register;