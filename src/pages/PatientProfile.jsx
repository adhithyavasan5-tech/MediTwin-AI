import { useEffect, useState } from "react";

import {
    doc,
    getDoc,
    updateDoc,
    setDoc
} from "firebase/firestore";

import {
    onAuthStateChanged
} from "firebase/auth";

import {
    auth,
    db
} from "../firebase";

import {
    useNavigate
} from "react-router-dom";

import {
    toast
} from "react-toastify";



function PatientProfile(){


const navigate = useNavigate();


const [userId,setUserId] = useState("");

const [loading,setLoading] = useState(true);



const [profile,setProfile] = useState({

name:"",
email:"",
phone:"",
age:"",
gender:"",
bloodGroup:"",
address:"",
emergencyContact:""

});





// Load Patient Profile

useEffect(()=>{


const unsubscribe = onAuthStateChanged(

auth,

async(user)=>{


if(!user){

navigate("/patient-login");

return;

}


setUserId(user.uid);



const patientRef = doc(

db,
"patients",
user.uid

);



const snap = await getDoc(patientRef);



if(snap.exists()){

setProfile((prev) => ({
  ...prev,
  ...snap.data(),
}));

}
else{


await setDoc(

patientRef,

{

uid:user.uid,

name:user.displayName,

email:user.email,

photo:user.photoURL || "",

phone:"",
age:"",
gender:"",
bloodGroup:"",
address:"",
emergencyContact:""

}

);



setProfile({

name:user.displayName,

email:user.email,

phone:"",
age:"",
gender:"",
bloodGroup:"",
address:"",
emergencyContact:""

});


}



setLoading(false);



}

);



return ()=>unsubscribe();



},[navigate]);







// Input Handler

const handleChange=(e)=>{


setProfile({

...profile,

[e.target.name]:e.target.value

});


};






// Update Profile
const updateProfile = async () => {

    // Phone Validation
    if (profile.phone.length !== 10) {
        toast.error("Enter valid mobile number");
        return;
    }

    // Age Validation
    if (profile.age < 1 || profile.age > 120) {
        toast.error("Invalid age");
        return;
    }

    try {

        await updateDoc(
            doc(db, "patients", userId),
            {
                ...profile,
                name: profile.name.trim(),
                address: profile.address.trim(),
                phone: profile.phone.replace(/\s/g, ""),
                updatedAt: new Date()
            }
        );

        toast.success("Profile Updated Successfully 🎉");

    } catch (error) {
        console.log(error);
        toast.error("Update Failed");
    }

};










if(loading){


return(

<div className="min-h-screen flex items-center justify-center">

<h1 className="text-2xl font-bold">

Loading Profile...

</h1>

</div>

)


}







return(


<div className="
min-h-screen
bg-gradient-to-br
from-blue-50
to-emerald-50
p-6
">



<div className="
max-w-5xl
mx-auto
">






{/* Header */}


<div className="
bg-white
rounded-3xl
shadow-lg
p-6
">


<h1 className="
text-3xl
font-bold
text-blue-700
">

👤 Patient Profile

</h1>


<p className="text-gray-500 mt-2">

Manage your digital health identity

</p>


</div>









{/* Profile Card */}



<div className="
bg-white
rounded-3xl
shadow-lg
p-8
mt-8
">





<div className="
flex
justify-center
">


<div className="
w-28
h-28
rounded-full
bg-blue-100
flex
items-center
justify-center
text-6xl
">

👤

</div>


</div>








<div className="
grid
md:grid-cols-2
gap-5
mt-8
">



<input

name="name"

value={profile.name}

onChange={handleChange}

placeholder="Full Name"

className="
border
rounded-xl
p-3
"

/>




<input

name="email"

value={profile.email}

disabled

className="
border
rounded-xl
p-3
bg-gray-100
"

/>






<input

name="phone"

value={profile.phone}

onChange={handleChange}

placeholder="Phone Number"

className="
border
rounded-xl
p-3
"

/>






<input

name="age"

value={profile.age}

onChange={handleChange}

placeholder="Age"

className="
border
rounded-xl
p-3
"

/>






<select

name="gender"

value={profile.gender}

onChange={handleChange}

className="
border
rounded-xl
p-3
"

>


<option value="">

Select Gender

</option>


<option>

Male

</option>


<option>

Female

</option>


<option>

Other

</option>


</select>







<input

name="bloodGroup"

value={profile.bloodGroup}

onChange={handleChange}

placeholder="Blood Group"

className="
border
rounded-xl
p-3
"

/>








<input

name="emergencyContact"

value={profile.emergencyContact}

onChange={handleChange}

placeholder="Emergency Contact"

className="
border
rounded-xl
p-3
"

/>







<textarea

name="address"

value={profile.address}

onChange={handleChange}

placeholder="Address"

className="
border
rounded-xl
p-3
md:col-span-2
"

/>






</div>







<button

onClick={updateProfile}

className="
mt-8
bg-blue-600
hover:bg-blue-700
text-white
px-8
py-3
rounded-xl
font-semibold
"

>

💾 Save Profile

</button>





</div>







{/* Health Summary */}



<div className="
grid
md:grid-cols-3
gap-6
mt-8
">



<div className="
bg-white
rounded-3xl
shadow
p-6
">

<h3 className="font-bold">

🩸 Blood Group

</h3>

<p className="text-xl mt-3">

{profile.bloodGroup || "-"}

</p>

</div>





<div className="
bg-white
rounded-3xl
shadow
p-6
">

<h3 className="font-bold">

🎂 Age

</h3>

<p className="text-xl mt-3">

{profile.age || "-"}

</p>

</div>





<div className="
bg-white
rounded-3xl
shadow
p-6
">

<h3 className="font-bold">

📞 Emergency

</h3>

<p className="text-xl mt-3">

{profile.emergencyContact || "-"}

</p>

</div>



</div>






</div>


</div>


);


}


export default PatientProfile;