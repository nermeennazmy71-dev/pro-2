// 1️⃣ تحديد العناصر
var products = document.querySelectorAll(".products")
var cart = document.getElementById("cart")
var totalDisplay = document.getElementById("total")
var showprice = document.getElementById("showprice")
var clear = document.getElementById("clear")
var searchBox = document.getElementById("search")
var items = document.querySelectorAll(".item")

// 2️⃣ متغيرات حساب السعر
var totalprice = 0
var count = 0
var selectedItems = ""

// 3️⃣ زر Shop لكل منتج
products.forEach(function(btn){
  btn.onclick = function(){
    var price = +(btn.getAttribute("price"))
    totalprice += price
    count++
    selectedItems += btn.parentElement.querySelector("h2").innerHTML + "<br>"
    cart.innerHTML = selectedItems
  }
})

// 4️⃣ زر Show Price مع خصم 30% لو اشترى 2 أو أكتر
showprice.onclick = function(){
  var finalprice = totalprice
  if(count >= 2){
    finalprice = totalprice * 0.7
    alert("لقد حصلت على خصم 30% 🎉")
  }
  totalDisplay.innerHTML = "Total Price = " + finalprice
}

// 5️⃣ زر Clear
clear.onclick = function(){
  cart.innerHTML = ""
  totalDisplay.innerHTML = ""
  totalprice = 0
  count = 0
  selectedItems = ""
}

// 6️⃣ Search Box لتصفية المنتجات
searchBox.addEventListener("keyup", function(){
  var term = searchBox.value.toLowerCase()
  items.forEach(function(item){
    var name = item.querySelector("h2").textContent.toLowerCase()
    if(name.indexOf(term) != -1){
      item.style.display = "block"
    } else {
      item.style.display = "none"
    }
  })
})

