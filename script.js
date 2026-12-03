let cart = []; let total = 0;
function toggleMenu(){ document.getElementById("nav").classList.toggle("active"); }
function toggleSearch(){ let b=document.getElementById("search-bar"); b.style.display=b.style.display==="block"?"none":"block"; }
function searchCard(){
  let val=document.getElementById("search-input").value.toLowerCase();
  document.querySelectorAll(".product-card").forEach(c=>{ c.style.display=c.innerText.toLowerCase().includes(val)?"block":"none"; });
}
function filterCards(){
  let set=document.getElementById("filter-set").value;
  let rar=document.getElementById("filter-rarity").value;
  let price=document.getElementById("filter-price").value;
  document.querySelectorAll(".product-card").forEach(c=>{
    let okSet = set==="all" || c.dataset.set===set;
    let okRar = rar==="all" || c.dataset.rarity===rar;
    let p = parseInt(c.dataset.price);
    let okPrice = price==="all" || (price==="low" && p<100) || (price==="mid" && p>=100 && p<=400) || (price==="high" && p>400);
    c.style.display = (okSet && okRar && okPrice) ? "block" : "none";
  });
}
function addToCart(name, price){ cart.push({name,price}); total+=price; document.getElementById("cart-number").innerText=cart.length; document.getElementById("cart-total").innerText=total; renderCart(); alert(name+" added!"); }
function renderCart(){ let box=document.getElementById("cart-items"); box.innerHTML=cart.length?"":"<p>Cart empty</p>"; cart.forEach((i,idx)=>{ box.innerHTML+=`<p>${idx+1}. ${i.name} - $${i.price}</p><hr>`; }); }
function openCart(){ document.getElementById("cart-modal").classList.add("active"); renderCart(); }
function closeCart(){ document.getElementById("cart-modal").classList.remove("active"); }
function checkoutWhatsApp(){ if(!cart.length) return alert("Cart empty"); let t="Hello KUROVAULT TCG! WHICH METHOD OF PAYMENT DO YOU PREFER?, I want to order:\n"; cart.forEach(i=>t+=`- ${i.name} ($${i.price})\n`); t+=`Total: $${total}`; window.open(`https://wa.me/19088401576?text=${encodeURIComponent(t)}`,"_blank"); }
document.getElementById("order-form").addEventListener("submit",function(e){ e.preventDefault(); let n=document.getElementById("name").value, p=document.getElementById("phone").value, pr=document.getElementById("product").value, a=document.getElementById("address").value; let t=`Hello KUROVAULT TCG! WHICH METHOD OF PAYMENT DO YOU PREFER?, my name is ${n}. I want ${pr}. Phone: ${p}, Address: ${a}`; window.open(`https://wa.me/19088401576?text=${encodeURIComponent(t)}`,"_blank"); this.reset(); });