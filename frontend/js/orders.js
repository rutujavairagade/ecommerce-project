async function loadOrders(){

const user =
JSON.parse(localStorage.getItem("user"));

if(!user){
window.location.href="login.html";
return;
}

const response =
await fetch("http://localhost:5000/api/orders");

const orders =
await response.json();

const myOrders =
orders.filter(
o => o.userId === user.id
);

let output="";

myOrders.forEach(order=>{

output += `

<div class="order-card">

<div class="order-header">

<h3>Order #${order._id.slice(-6)}</h3>

<span class="status">
${order.status}
</span>

</div>

<div class="order-body">

<p>
📅 Order Date:
${new Date(order.date).toLocaleDateString()}
</p>

<p>
💳 Payment:
${order.paymentMethod}
</p>

<p>
🛍 Products:
${order.products.length}
</p>

<p class="total-price">
₹${order.total}
</p>

</div>

</div>

`;

});

document.getElementById("ordersList").innerHTML =
output || "<h3>No Orders Found</h3>";

}

loadOrders();