const BOT_TOKEN = "8601652995:AAH3robu-92FVdEicqDbwBX0gA0VnOf3rSI";
const CHAT_ID = "7094227745";

const popup = document.getElementById("orderBox");

const buyButtons = document.querySelectorAll(".buy-btn");

const cartCount = document.getElementById("cartCount");
const cartBtn = document.getElementById("cartBtn");

const cartBox = document.getElementById("cartBox");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

const closeCart = document.getElementById("closeCart");
const closeOrder = document.getElementById("close");
const sendOrder = document.getElementById("sendOrder");

const startButton = document.querySelector(".hero button");

let cart = [];

// მთავარი ღილაკი

startButton.onclick = () => {

    document.getElementById("shirts").scrollIntoView({
        behavior:"smooth"
    });

};

// პროდუქტში დამატება

buyButtons.forEach(btn => {

btn.onclick = () => {

    let card = btn.closest(".card");

    let size = card.querySelector(".size-select")?.value || "არ არჩეულია";

    let color = card.querySelector(".color-select")?.value || "არ არჩეულია";

    cart.push({

        name: btn.dataset.name,

        price: Number(btn.dataset.price),

        size:size,

        color:color,

        quantity:1

    });

    updateCartCount();

    popup.style.display="flex";

};

});

// კალათის რაოდენობა

function updateCartCount(){

    cartCount.textContent = cart.reduce(

        (sum,item)=>sum + item.quantity,

        0

    );

}

// კალათის გახსნა

cartBtn.onclick = () => {

    cartBox.style.display="block";

    cartItems.innerHTML="";

    let total = 0;

    cart.forEach((item,index)=>{

        total += item.price * item.quantity;

        cartItems.innerHTML += `

        <div class="cart-item">

        <p>${item.name}</p>

        <small>
        ზომა: ${item.size}<br>
        ფერი: ${item.color}
        </small>

        <br>

        რაოდენობა: ${item.quantity}

        <button onclick="changeQuantity(${index},-1)">
        -
        </button>

        <button onclick="changeQuantity(${index},1)">
        +
        </button>

        </div>

        `;

    });

    cartTotal.textContent = total;

};

// რაოდენობის შეცვლა

function changeQuantity(index,value){

    cart[index].quantity += value;

    if(cart[index].quantity <= 0){

        cart.splice(index,1);

    }

    updateCartCount();

    cartBtn.click();

}

// კალათის დახურვა

closeCart.onclick = () => {

    cartBox.style.display="none";

};

// შეკვეთის ფანჯრის დახურვა

closeOrder.onclick = () => {

    popup.style.display="none";

};

// შეკვეთის გაგზავნა

sendOrder.onclick = () => {

    if(cart.length === 0){

        alert("კალათა ცარიელია");

        return;

    }

    let products = "";

    let total = 0;

    cart.forEach(item => {

        products += 
        `${item.name} | ზომა: ${item.size} | ფერი: ${item.color} | რაოდენობა: ${item.quantity}\n`;

        total += item.price * item.quantity;

    });

    let name = document.getElementById("customerName").value;

    let phone = document.getElementById("customerPhone").value;

    let info = document.getElementById("customerInfo").value;

    let message = 
`![🛒](https://static.xx.fbcdn.net/images/emoji.php/v9/t1c/1/16/1f6d2.png) ახალი შეკვეთა

![👤](https://static.xx.fbcdn.net/images/emoji.php/v9/ta/1/16/1f464.png) სახელი:
${name}

![📞](https://static.xx.fbcdn.net/images/emoji.php/v9/t4d/1/16/1f4de.png) ტელეფონი:
${phone}

![👕](https://static.xx.fbcdn.net/images/emoji.php/v9/tec/1/16/1f455.png) პროდუქტები:
${products}

![📝](https://static.xx.fbcdn.net/images/emoji.php/v9/tcc/1/16/1f4dd.png) დამატებითი ინფორმაცია:
${info}

![💰](https://static.xx.fbcdn.net/images/emoji.php/v9/t5a/1/16/1f4b0.png) ჯამი:
${total}₾`;

fetch(

`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,

{

method:"POST",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify({

chat_id:CHAT_ID,

text:message

})

}

)

.then(()=>{

alert("![✅](https://static.xx.fbcdn.net/images/emoji.php/v9/t33/1/16/2705.png) შეკვეთა გამოგზავნილია");

popup.style.display="none";

});

};
/* SEARCH FUNCTION */

const searchInput = document.getElementById("search");
const products = document.querySelectorAll(".card");


searchInput.addEventListener("input", function(){

    let value = this.value.toLowerCase();


    products.forEach(card => {

        let name = card
        .querySelector("h3")
        .textContent
        .toLowerCase();


        if(name.includes(value)){

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });


})