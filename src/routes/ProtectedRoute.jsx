import { Navigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth, db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import { useEffect, useState } from "react";


function ProtectedRoute({children, allowedRole}){


const [loading,setLoading]=useState(true);
const [role,setRole]=useState(null);



useEffect(()=>{


const unsubscribe = onAuthStateChanged(
auth,
async(user)=>{


if(!user){

setRole(null);
setLoading(false);
return;

}



// check users
let snap = await getDoc(
doc(db,"users",user.uid)
);


if(snap.exists()){

setRole(
snap.data().role
);

setLoading(false);
return;

}



// check doctors

snap = await getDoc(
doc(db,"doctors",user.uid)
);


if(snap.exists()){

setRole(
snap.data().role
);

setLoading(false);
return;

}




// check patients

snap = await getDoc(
doc(db,"patients",user.uid)
);


if(snap.exists()){

setRole(
snap.data().role
);

setLoading(false);
return;

}



setRole(null);
setLoading(false);



});


return ()=>unsubscribe();


},[]);




if(loading)
return <h2>Loading...</h2>;



console.log(
"Firebase User:",
auth.currentUser?.email
);


console.log(
"Role:",
role
);



if(role !== allowedRole){

return <Navigate to="/login" replace />;

}



return children;


}


export default ProtectedRoute;