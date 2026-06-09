async function submitFeedback(){

const feedback={

name:
document.getElementById("name").value,

email:
document.getElementById("email").value,

rating:
document.getElementById("rating").value,

message:
document.getElementById("message").value

};

await fetch(
"http://localhost:5000/api/feedback",
{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(feedback)
}
);

alert(
"Thank You For Feedback"
);

}