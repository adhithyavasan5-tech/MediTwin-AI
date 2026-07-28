import { useState } from "react";

import {
  HiPaperAirplane,
  HiOutlineChatAlt2
} from "react-icons/hi";



function AIChat(){


const [message,setMessage] = useState("");

const [chat,setChat] = useState([

{
sender:"ai",
text:"Hello 👋 I am MediTwin AI Assistant. How can I help your health today?"
}

]);







const generateResponse=(msg)=>{


const text = msg.toLowerCase();



if(
text.includes("fever") ||
text.includes("cold") ||
text.includes("cough")
){

return "🤒 Please take proper rest, drink enough water and monitor your symptoms. If symptoms continue, consult a doctor.";

}



if(
text.includes("appointment") ||
text.includes("doctor")
){

return "📅 You can book an appointment from your Patient Dashboard. Choose your preferred doctor and time.";

}



if(
text.includes("medicine") ||
text.includes("tablet")
){

return "💊 I can provide general health guidance, but medicine decisions should be taken with a qualified doctor.";

}



if(
text.includes("emergency") ||
text.includes("pain")
){

return "🚨 If you feel it is an emergency, please contact emergency services or visit the nearest hospital.";

}



return "🤖 I understand your concern. Please provide more details about your symptoms or health issue.";

};










const sendMessage=()=>{


if(!message.trim())
return;



const userMessage={

sender:"user",

text:message

};



setChat(prev=>[

...prev,

userMessage

]);





setTimeout(()=>{


const aiMessage={

sender:"ai",

text:generateResponse(message)

};



setChat(prev=>[

...prev,

aiMessage

]);


},500);




setMessage("");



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
shadow-xl
p-6
">


<div className="
flex
items-center
gap-3
">


<div className="
text-4xl
">

🤖

</div>


<div>

<h1 className="
text-3xl
font-bold
text-blue-700
">

MediTwin AI Assistant

</h1>


<p className="
text-gray-500
">

Smart Healthcare Support

</p>


</div>


</div>









<div className="
mt-8
h-[450px]
overflow-y-auto
space-y-4
p-4
bg-gray-50
rounded-2xl
">



{

chat.map((msg,index)=>(


<div

key={index}

className={

msg.sender==="user"

?

"flex justify-end"

:

"flex justify-start"

}

>


<div className={

msg.sender==="user"

?

"bg-blue-600 text-white p-4 rounded-2xl max-w-md"

:

"bg-white shadow p-4 rounded-2xl max-w-md"

}

>


{

msg.sender==="ai"

&&

<HiOutlineChatAlt2 className="inline mr-2"/>

}


{msg.text}


</div>


</div>


))


}



</div>









<div className="
flex
gap-3
mt-5
">


<input

value={message}

onChange={(e)=>
setMessage(e.target.value)
}

onKeyDown={(e)=>{

if(e.key==="Enter")
sendMessage();

}}

placeholder="Ask your health question..."

className="
flex-1
border
rounded-xl
p-3
outline-none
"

/>



<button

onClick={sendMessage}

className="
bg-blue-600
text-white
px-5
rounded-xl
flex
items-center
gap-2
"

>

<HiPaperAirplane/>

Send

</button>



</div>








</div>


</div>


</div>


);


}


export default AIChat;