
var products = document.querySelectorAll(".products")
var cart = document.getElementById("cart")
var totalDisplay = document.getElementById("total")
var showprice = document.getElementById("showprice")
var clear = document.getElementById("clear")
var searchBox = document.getElementById("search")
var items = document.querySelectorAll(".item")
var totalprice = 0
var count = 0
var selectedItems = ""


products.forEach(function(btn){
  btn.onclick = function(){
    var price = +(btn.getAttribute("price"))
    totalprice += price
    count++
    selectedItems += btn.parentElement.querySelector("h3").innerHTML + "<br>"
    cart.innerHTML = selectedItems
  }
})


showprice.onclick = function(){
  var finalprice = totalprice
  if(count >= 2){
    finalprice = totalprice 
    alert("لقد حصلت على خصم 30% 🎉")
  }
  totalDisplay.innerHTML = "Total Price = " + finalprice
}


clear.onclick = function(){
  cart.innerHTML = ""
  totalDisplay.innerHTML = ""
  totalprice = 0
  count = 0
  selectedItems = ""
}


searchBox.addEventListener("keyup", function(){
  var term = searchBox.value.toLowerCase()
  items.forEach(function(item){
    var name = item.querySelector("h3").textContent.toLowerCase()
    if(name.indexOf(term) != -1){
      item.style.display = "block"
    } else {
      item.style.display = "none"
    }
  })
})