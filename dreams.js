let cart = [];
let count = 0;
let total = 0;
function toggleCart(productid,price){
    let btn = document.getElementById("btn-" + productid);
    let cartcount = document.getElementById("cartcount");
    let pricetext = document.getElementById("price-" +productid);
    let totalprice = document.getElementById("totalprice");
    if(cart.includes(productid)){
        cart = cart.filter(id => id !== productid);
        count--;
        total-= price;
        btn.innerHTML = "ADD TO CART";
        btn.style.background = "orange";
        btn.style.color = "white";
        pricetext.innerHTML ="";
    }else{
        cart.push(productid);
        count++;
        total +=price;
        btn.innerHTML = "REMOVE FROM CART";
        btn.style.background = "#ffCD9E";
        btn.style.color = "black";
        pricetext.innerHTML = "price<br>$" + price.toLocaleString();
    }
    cartcount.innerHTML = count;
    totalprice.innerHTML = total.toLocaleString();
     
     console.log("CART ITEM:", cart,"total:",total);
}




cart = [];
prices ={air:25, sam:80, ps:10,lp:30,acc:15};
function toggleModal(){
    document.getElementById("cartmodal").style.display = document.getElementById("cartmodal").style.display=="block"?"none":block;
    renderCart();
}
function renderCart(){
    let cartitemsdiv = document.getElementById("cartitems");
    let total = 0;
    if(cart.length === 0){
        cartitemsdiv.innerHTML = "<p>YOUR CART IS EMPTY</p>";
    }else{
        cartitemsdiv.innerHTML = "";
        cart.foreach(id => {
            total += prices[id];
            cartitemsdiv.innerHTML += '<p>${id.toUpperCase()} - ${prices[id]}</p>';
        });
    }
    document.getElementById("modaltotal").innerHTML = total;
}
function checkout(){
    let name = document.getElementById("username").value;
    if(name ===""){
        alert("ENTER YOUR NAME");return;}
        alert("ORDER PLACED FOR " + name + " .TOTAL AMOUNT IS $ " + document.getElementById("totalprice").innerText );
        clearCart();
        toggleModal();
    }

function clearCart(){
    cart = [];
    count = 0;
    total = 0;
    document.getElementById("cartcount").innerHTML = 0;
    document.getElementById("totalprice").innerHTML = 0;
    renderCart();
}

