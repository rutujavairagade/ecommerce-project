async function loadProducts(){

try{

const response =
await fetch(
"http://localhost:5000/api/products"
);

const products =
await response.json();

let output = "";

products.forEach(product=>{

output += `

<div class="card">

<img
src="${product.image}"
alt="${product.name}">

<h3>${product.name}</h3>

<p class="price">
₹${product.price}
</p>

<p class="desc">
${product.description}
</p>

<p>
<b>Category:</b>
${product.category || "General"}
</p>

<p>
<b>Stock:</b>
${product.stock || 0}
</p>

<div class="btn-group">

<button
class="details-btn"
onclick="viewProduct('${product._id}')">

View Details

</button>

<button
class="cart-btn"
onclick="addToCart('${product._id}')">

Add To Cart

</button>

</div>

</div>

`;

});

document.getElementById("products")
.innerHTML = output;

}catch(error){

console.log(error);

}

}

function viewProduct(id){

window.location.href =
`product.html?id=${id}`;

}

function addToCart(id){

let cart =
JSON.parse(
localStorage.getItem("cart")
) || [];

const existing =
cart.find(item => item.id === id);

if(existing){

existing.quantity++;

}else{

cart.push({
id:id,
quantity:1
});

}

localStorage.setItem(
"cart",
JSON.stringify(cart)
);

alert("Product Added To Cart");

}

loadProducts();