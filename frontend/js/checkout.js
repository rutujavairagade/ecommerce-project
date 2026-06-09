window.onload = function(){

showPaymentFields();

document
.getElementById("payment")
.addEventListener(
"change",
showPaymentFields
);

};

function showPaymentFields(){

const payment =
document.getElementById("payment").value;

const fields =
document.getElementById("paymentFields");

if(payment==="UPI"){

fields.innerHTML = `

<input
type="text"
id="upiId"
placeholder="Enter UPI ID">

`;

}

else if(
payment==="Credit Card" ||
payment==="Debit Card"
){

fields.innerHTML = `

<input
type="text"
id="cardNumber"
placeholder="Card Number">

<input
type="text"
id="cardName"
placeholder="Card Holder Name">

<input
type="text"
id="expiry"
placeholder="MM/YY">

<input
type="password"
id="cvv"
placeholder="CVV">

`;

}

else{

fields.innerHTML = `

<div
style="
padding:15px;
background:#f1f5f9;
border-radius:8px;
margin-top:10px;
">

Cash On Delivery Selected

</div>

`;

}

}

async function placeOrder(){

const address =
document.getElementById("address").value.trim();

const city =
document.getElementById("city").value.trim();

const pincode =
document.getElementById("pincode").value.trim();

const phone =
document.getElementById("phone").value.trim();

const paymentMethod =
document.getElementById("payment").value;

if(
!address ||
!city ||
!pincode ||
!phone
){

document.getElementById("msg")
.innerHTML =
"Please fill all fields";

return;

}

if(!/^[0-9]{6}$/.test(pincode)){

document.getElementById("msg")
.innerHTML =
"Invalid Pincode";

return;

}

if(!/^[0-9]{10}$/.test(phone)){

document.getElementById("msg")
.innerHTML =
"Invalid Phone Number";

return;

}

if(paymentMethod==="UPI"){

const upiId =
document.getElementById("upiId").value;

if(!upiId){

alert(
"Please Enter UPI ID"
);

return;

}

}

if(
paymentMethod==="Credit Card" ||
paymentMethod==="Debit Card"
){

const cardNumber =
document.getElementById("cardNumber").value;

const cardName =
document.getElementById("cardName").value;

const expiry =
document.getElementById("expiry").value;

const cvv =
document.getElementById("cvv").value;

if(
!cardNumber ||
!cardName ||
!expiry ||
!cvv
){

alert(
"Please Fill Card Details"
);

return;

}

}

const user =
JSON.parse(
localStorage.getItem("user")
);

if(!user){

alert(
"Please Login First"
);

window.location.href =
"login.html";

return;

}

const cart =
JSON.parse(
localStorage.getItem("cart")
) || [];

const total =
Number(
localStorage.getItem("grandTotal")
) || 0;

const order = {

userId:user.id,

products:cart,

total,

address,
city,
pincode,
phone,

paymentMethod,

status:"Paid",

date:new Date()

};

try{

const response =
await fetch(
"http://localhost:5000/api/orders",
{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(order)
}
);

await response.json();

alert(
"✅ Payment Successful\n\nOrder Placed Successfully"
);

localStorage.removeItem("cart");
localStorage.removeItem("grandTotal");

window.location.href =
"index.html";

}
catch(error){

console.log(error);

document.getElementById("msg")
.innerHTML =
"Something went wrong";

}

}