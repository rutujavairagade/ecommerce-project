async function register(){

const name =
document.getElementById("name").value.trim();

const email =
document.getElementById("email").value.trim();

const password =
document.getElementById("password").value;

const confirm =
document.getElementById("confirmPassword").value;

const msg =
document.getElementById("msg");

msg.innerHTML = "";
msg.style.color = "red";

if(name.length < 3){

msg.innerHTML =
"Name must contain at least 3 characters";

return;

}

const emailPattern =
/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!emailPattern.test(email)){

msg.innerHTML =
"Enter valid email address";

return;

}

if(password.length < 6){

msg.innerHTML =
"Password must be at least 6 characters";

return;

}

if(password !== confirm){

msg.innerHTML =
"Passwords do not match";

return;

}

try{

const response =
await fetch(
"http://localhost:5000/api/auth/register",
{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
name,
email,
password
})
}
);

const data =
await response.json();

if(response.ok){

alert(data.message);

window.location.href =
"login.html";

}else{

msg.innerHTML =
data.message;

}

}catch(error){

msg.innerHTML =
"Server Error";

}

}