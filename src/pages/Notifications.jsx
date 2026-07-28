import { useEffect, useState } from "react";

import {
  collection,
  query,
  where,
  onSnapshot,
  orderBy,
  updateDoc,
  doc
} from "firebase/firestore";

import {
  onAuthStateChanged
} from "firebase/auth";

import {
  auth,
  db
} from "../firebase";



function Notifications(){


const [notifications,setNotifications] = useState([]);

const [userId,setUserId] = useState("");





useEffect(()=>{


const unsubscribeAuth =

onAuthStateChanged(
auth,
(user)=>{


if(user){

setUserId(user.uid);



const q = query(

collection(db,"notifications"),

where(
"userId",
"==",
user.uid
),

orderBy(
"createdAt",
"desc"
)

);



const unsubscribeNotifications =

onSnapshot(

q,

(snapshot)=>{


const data = snapshot.docs.map(item=>({


id:item.id,

...item.data()


}));


setNotifications(data);



}

);



return ()=>unsubscribeNotifications();


}


}

);



return ()=>unsubscribeAuth();



},[]);








const markRead = async(id)=>{


await updateDoc(

doc(
db,
"notifications",
id
),

{

read:true

}

);


};









return(

<div className="
min-h-screen
bg-gradient-to-br
from-blue-50
to-emerald-50
p-6
">


<div className="
max-w-4xl
mx-auto
">


<div className="
bg-white
rounded-3xl
shadow-lg
p-8
">


<h1 className="
text-3xl
font-bold
text-blue-700
">

🔔 Notifications

</h1>



<p className="
text-gray-500
mt-2
">

Hospital updates and alerts

</p>







{

notifications.length===0 ?


<p className="
mt-8
text-gray-500
">

No notifications

</p>


:


notifications.map((n)=>(



<div

key={n.id}

onClick={()=>markRead(n.id)}

className={`
mt-5
p-5
rounded-2xl
cursor-pointer
border

${
n.read
?
"bg-gray-100"
:
"bg-blue-50"
}

`}

>


<h2 className="
font-bold
text-lg
">

{n.title}

</h2>


<p className="
mt-2
text-gray-600
">

{n.message}

</p>



<span className="
text-sm
text-gray-400
">

{n.type}

</span>


</div>



))


}





</div>


</div>


</div>

);


}


export default Notifications;