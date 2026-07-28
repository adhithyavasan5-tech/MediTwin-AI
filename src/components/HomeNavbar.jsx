import { Link } from "react-router-dom";


function HomeNavbar(){

return (

<nav className="
bg-white
shadow-md
px-6
py-4
flex
justify-between
items-center
">


{/* Logo */}

<div>

<h1 className="
text-2xl
font-bold
text-sky-700
">

🏥 MediTwin AI

</h1>

<p className="text-xs text-gray-500">
Smart Hospital Digital Twin
</p>

</div>



{/* Login Menu */}

<div className="flex gap-4">


<Link
to="/patient-login"
className="
text-green-600
font-semibold
hover:text-green-800
"
>
Patient
</Link>



<Link
to="/doctor-login"
className="
text-purple-600
font-semibold
hover:text-purple-800
"
>
Doctor
</Link>



<Link
to="/login"
className="
text-sky-600
font-semibold
hover:text-sky-800
"
>
Admin
</Link>


</div>


</nav>

)

}


export default HomeNavbar;