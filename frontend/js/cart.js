let grandTotal = 0;

async function loadCart(){

const cart =
JSON.parse(localStorage.getItem("cart")) || [];

const response =
await fetch("http://localhost:5000/api/products");

const products =
await response.json();

let output = "";

grandTotal = 0;

cart.forEach((item,index)=>{

const product =
products.find(
p => String(p._id) === String(item.id)
);

if(product){

const subtotal =
product.price * item.quantity;

grandTotal += subtotal;

output += `

<div class="cart-card">

<img src="${product.image}">

<div>

<h3>${product.name}</h3>

<p>Price: ₹${product.price}</p>

<p>Quantity: ${item.quantity}</p>

<p><b>Subtotal:</b> ₹${subtotal}</p>

<button onclick="increaseQty('${item.id}')">
+
</button>

<button onclick="decreaseQty('${item.id}')">
-
</button>

<button onclick="removeItem(${index})">
Remove
</button>

</div>

</div>

`;

}

});

document.getElementById("cartItems").innerHTML = output;

document.getElementById("total").innerHTML =
`Total: ₹${grandTotal}`;

localStorage.setItem(
"grandTotal",
grandTotal
);

}

function increaseQty(id){

let cart =
JSON.parse(localStorage.getItem("cart")) || [];

const item =
cart.find(i => i.id === id);

item.quantity++;

localStorage.setItem(
"cart",
JSON.stringify(cart)
);

loadCart();

}

function decreaseQty(id){

let cart =
JSON.parse(localStorage.getItem("cart")) || [];

const item =
cart.find(i => i.id === id);

if(item.quantity > 1){

item.quantity--;

}else{

cart =
cart.filter(i => i.id !== id);

}

localStorage.setItem(
"cart",
JSON.stringify(cart)
);

loadCart();

}

function removeItem(index){

let cart =
JSON.parse(localStorage.getItem("cart")) || [];

cart.splice(index,1);

localStorage.setItem(
"cart",
JSON.stringify(cart)
);

loadCart();

}

function checkout(){

if(grandTotal === 0){

alert("Cart is Empty");
return;

}

window.location.href =
"checkout.html";

}

loadCart();