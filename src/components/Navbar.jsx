import { NavLink } from "react-router-dom";

import {
    HiHome,
    HiUserGroup,
    HiBriefcase,
    HiCalendar
} from "react-icons/hi";


function Navbar(){


const menu=[

{
name:"Dashboard",
path:"/dashboard",
icon:<HiHome/>
},

{
name:"Patients",
path:"/patients",
icon:<HiUserGroup/>
},

{
name:"Doctors",
path:"/doctors",
icon:<HiBriefcase/>
},

{
name:"Appointments",
path:"/appointments",
icon:<HiCalendar/>
}

];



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

<p className="
text-xs
text-gray-500
">

Smart Hospital Digital Twin

</p>

</div>







{/* Menu */}


<div className="
flex
gap-3
">


{

menu.map((item)=>(


<NavLink

key={item.path}

to={item.path}

className={({isActive})=>

`
flex
items-center
gap-2
px-4
py-2
rounded-xl
transition

${
isActive

?

"bg-sky-600 text-white shadow"

:

"text-gray-600 hover:bg-sky-100"

}

`

}

>


{item.icon}

{item.name}


</NavLink>


))

}


</div>



</nav>

);


}


export default Navbar;