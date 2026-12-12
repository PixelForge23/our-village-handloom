/* OUR VILLAGE – catalogue starter.
   Demo admin password: OVadmin@2026 (change before publishing).
   Products are stored in this browser's localStorage. This is not a secure multi-user backend.
*/
const WHATSAPP_NUMBER = "917288970502"; // India country code +91
const ADMIN_PASSWORD = "OVadmin@2026";
const STORAGE_KEY = "ov_handloom_products_v1";
const SESSION_KEY = "ov_admin_logged_in";
const money = value => "₹" + Number(value || 0).toLocaleString("en-IN");
const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const placeholder = "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=80";

const starterProducts = [
 {id:"OV001",name:"Pochampally Ikat Saree",price:3500,category:"Pochampally",fabric:"Cotton Silk",colour:"Maroon & Gold",length:"6.3 metres",blouse:"Included",status:"available",description:"A graceful handloom-inspired design with traditional ikat character. Contact us to confirm the exact weave, finish and availability.",image:"https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=85",created:1},
 {id:"OV002",name:"Classic Gadwal Saree",price:4500,category:"Gadwal",fabric:"Silk Cotton",colour:"Wine & Gold",length:"6.3 metres",blouse:"Included",status:"available",description:"A classic festive look with a rich traditional palette. Ask us for additional photos and product details.",image:"https://images.unsplash.com/photo-1583391733956-6c78276477e4?auto=format&fit=crop&w=900&q=85",created:2},
 {id:"OV003",name:"Traditional Silk Saree",price:5200,category:"Silk Sarees",fabric:"Silk",colour:"Pink & Gold",length:"6.3 metres",blouse:"Included",status:"available",description:"A timeless saree selection for celebrations and special occasions. Please message us to confirm stock.",image:"https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=900&q=85",created:3},
 {id:"OV004",name:"Everyday Cotton Handloom",price:2200,category:"Cotton Sarees",fabric:"Cotton",colour:"Blue & Rust",length:"6.3 metres",blouse:"Not specified",status:"sold",description:"A comfortable traditional style. This sample listing is marked sold out.",image:"https://images.unsplash.com/photo-1610189012906-4c4b4f4a2b2d?auto=format&fit=crop&w=900&q=85",created:4}
];
function getProducts(){
  try { const saved=localStorage.getItem(STORAGE_KEY); if(saved) return JSON.parse(saved); localStorage.setItem(STORAGE_KEY,JSON.stringify(starterProducts)); }
  catch(e){ console.warn("Storage unavailable",e); }
  return starterProducts.slice();
}
function saveProducts(products){ localStorage.setItem(STORAGE_KEY,JSON.stringify(products)); }
function waLink(message){return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;}
function bindWhatsApp(){
 document.querySelectorAll("[data-whatsapp-general]").forEach(el=>{el.href=waLink("Hello Our Village! I would like to know more about your handloom saree collection.");el.target="_blank";el.rel="noopener";});
}
function productCard(p){
 const sold=p.status==="sold";
 return `<article class="product-card">
  <a class="product-image-wrap" href="product.html?id=${encodeURIComponent(p.id)}">
   <img class="product-image" src="${esc(p.image||placeholder)}" alt="${esc(p.name)}" loading="lazy" onerror="this.src='${placeholder}'">
   <span class="status-pill ${sold?"sold":""}">${sold?"Sold out":"Available"}</span>
  </a>
  <div class="product-info"><span class="product-category">${esc(p.category||"Handloom")}</span><h3>${esc(p.name)}</h3>
  <div class="product-meta">${esc([p.fabric,p.colour].filter(Boolean).join(" · "))}</div>
  <div class="product-bottom"><span class="product-price">${money(p.price)}</span><a class="view-link" href="product.html?id=${encodeURIComponent(p.id)}">VIEW DETAILS →</a></div></div></article>`;
}
function initCatalogue(){
 const grid=document.getElementById("productGrid"); if(!grid)return;
 const search=document.getElementById("searchInput"),category=document.getElementById("categoryFilter"),sort=document.getElementById("sortFilter");
 const products=getProducts();
 [...new Set(products.map(p=>p.category).filter(Boolean))].sort().forEach(c=>{const o=document.createElement("option");o.value=c;o.textContent=c;category.append(o);});
 function render(){
  let list=getProducts(),q=search.value.trim().toLowerCase(),cat=category.value;
  if(q)list=list.filter(p=>[p.name,p.category,p.fabric,p.colour,p.id].join(" ").toLowerCase().includes(q));
  if(cat!=="all")list=list.filter(p=>p.category===cat);
  if(sort.value==="price-low")list.sort((a,b)=>a.price-b.price);
  if(sort.value==="price-high")list.sort((a,b)=>b.price-a.price);
  if(sort.value==="newest")list.sort((a,b)=>(b.created||0)-(a.created||0));
  grid.innerHTML=list.map(productCard).join("");
  document.getElementById("collectionCount").textContent=`${list.length} ${list.length===1?"saree":"sarees"}`;
  document.getElementById("emptyState").classList.toggle("hidden",list.length!==0);
 }
 [search,category,sort].forEach(el=>el.addEventListener("input",render));render();
}
function initProductPage(){
 const root=document.getElementById("productDetail");if(!root)return;
 const id=new URLSearchParams(location.search).get("id"),p=getProducts().find(x=>x.id===id);
 document.getElementById("year").textContent=new Date().getFullYear();
 if(!p){root.innerHTML=`<div class="not-found"><span class="eyebrow">OUR VILLAGE</span><h1>Saree not found</h1><p>This product may have been removed from the collection.</p><a class="button button-maroon" href="./#collection">Browse collection</a></div>`;return;}
 const sold=p.status==="sold";
 const images=[p.image||placeholder,...(p.extraImages||[])].filter(Boolean);
 root.innerHTML=`<div class="detail-layout">
  <div><img class="detail-main-image" id="mainProductImage" src="${esc(images[0])}" alt="${esc(p.name)}" onerror="this.src='${placeholder}'">
  <div class="detail-thumbs">${images.map((img,i)=>`<img class="detail-thumb ${i===0?"active":""}" src="${esc(img)}" alt="Product photo ${i+1}" data-image="${esc(img)}">`).join("")}</div></div>
  <div class="detail-copy"><span class="eyebrow">${esc(p.category||"HANDLOOM COLLECTION")} · ${esc(p.id)}</span><h1>${esc(p.name)}</h1>
  <div class="detail-status ${sold?"sold":""}">${sold?"CURRENTLY SOLD OUT":"● AVAILABLE – SUBJECT TO CONFIRMATION"}</div>
  <div class="detail-price">${money(p.price)}</div><p class="detail-description">${esc(p.description||"Contact us for more details about this saree.")}</p>
  <div class="detail-specs">${[["Product ID",p.id],["Category",p.category],["Fabric",p.fabric],["Colour",p.colour],["Length",p.length],["Blouse piece",p.blouse],["Availability",sold?"Sold out":"Available"]].filter(row=>row[1]).map(row=>`<div class="spec-row"><span>${esc(row[0])}</span><strong>${esc(row[1])}</strong></div>`).join("")}</div>
  <a class="button detail-whatsapp" href="${waLink(`Hello Our Village! I am interested in ${p.name} (Product ID: ${p.id}, Price: ${money(p.price)}). Please share more details and confirm availability.`)}" target="_blank" rel="noopener">${sold?"Ask about similar sarees":"Contact Now on WhatsApp"} ↗</a>
  <p class="detail-note">No online payment or checkout. Contact us directly to enquire and confirm availability.</p></div></div>`;
 root.querySelectorAll(".detail-thumb").forEach(t=>t.addEventListener("click",()=>{document.getElementById("mainProductImage").src=t.dataset.image;root.querySelectorAll(".detail-thumb").forEach(x=>x.classList.remove("active"));t.classList.add("active");}));
}
function initAdmin(){
 const loginCard=document.getElementById("loginCard");if(!loginCard)return;
 const dashboard=document.getElementById("dashboard"),loginForm=document.getElementById("loginForm");
 function showDashboard(){loginCard.classList.add("hidden");dashboard.classList.remove("hidden");renderAdmin();}
 function showLogin(){dashboard.classList.add("hidden");loginCard.classList.remove("hidden");}
 if(sessionStorage.getItem(SESSION_KEY)==="yes")showDashboard();
 loginForm.addEventListener("submit",e=>{e.preventDefault();const msg=document.getElementById("loginMessage");if(document.getElementById("adminPassword").value===ADMIN_PASSWORD){sessionStorage.setItem(SESSION_KEY,"yes");msg.textContent="";showDashboard();}else msg.textContent="Incorrect password. Please try again.";});
 document.getElementById("logoutBtn").addEventListener("click",()=>{sessionStorage.removeItem(SESSION_KEY);showLogin();});
 const form=document.getElementById("productForm"),fileInput=document.getElementById("pImageFile");
 let chosenImage="";
 fileInput.addEventListener("change",()=>{const f=fileInput.files[0];if(!f)return;if(f.size>1200000){alert("Please choose an image smaller than 1.2 MB.");fileInput.value="";return;}const reader=new FileReader();reader.onload=()=>{chosenImage=reader.result;document.getElementById("pImage").value="";};reader.readAsDataURL(f);});
 form.addEventListener("submit",e=>{
  e.preventDefault();const products=getProducts(),id=document.getElementById("editId").value||("OV"+Date.now().toString().slice(-8));
  const old=products.find(p=>p.id===id);
  const image=chosenImage||document.getElementById("pImage").value.trim()||(old&&old.image)||placeholder;
  const item={id,name:document.getElementById("pName").value.trim(),price:Number(document.getElementById("pPrice").value),category:document.getElementById("pCategory").value,fabric:document.getElementById("pFabric").value.trim(),colour:document.getElementById("pColour").value.trim(),length:document.getElementById("pLength").value.trim(),blouse:document.getElementById("pBlouse").value,status:document.getElementById("pStatus").value,description:document.getElementById("pDescription").value.trim(),image,created:old?old.created:Date.now()};
  if(old)products[products.findIndex(p=>p.id===id)]=item;else products.unshift(item);
  try{saveProducts(products);document.getElementById("productMessage").textContent="Product saved successfully.";resetForm();renderAdmin();}catch(err){document.getElementById("productMessage").textContent="Could not save. Image may be too large for browser storage. Use a hosted image URL or a smaller image.";}
 });
 function resetForm(){form.reset();document.getElementById("editId").value="";document.getElementById("formTitle").textContent="Add a saree";document.getElementById("saveProductBtn").textContent="Save product";document.getElementById("cancelEditBtn").classList.add("hidden");chosenImage="";fileInput.value="";}
 document.getElementById("cancelEditBtn").addEventListener("click",resetForm);
 function renderAdmin(){
  const products=getProducts();document.getElementById("totalStat").textContent=products.length;document.getElementById("availableStat").textContent=products.filter(p=>p.status!=="sold").length;document.getElementById("soldStat").textContent=products.filter(p=>p.status==="sold").length;document.getElementById("adminProductCount").textContent=`${products.length} items`;
  const list=document.getElementById("adminProductList");
  list.innerHTML=products.length?products.map(p=>`<div class="admin-item"><img src="${esc(p.image||placeholder)}" alt="" onerror="this.src='${placeholder}'"><div class="admin-item-info"><strong>${esc(p.name)}</strong><small>${esc(p.id)} · ${money(p.price)} · ${p.status==="sold"?"Sold out":"Available"}</small></div><div class="admin-item-actions"><button class="mini-btn" data-edit="${esc(p.id)}">Edit</button><button class="mini-btn" data-toggle="${esc(p.id)}">${p.status==="sold"?"Available":"Sold out"}</button><button class="mini-btn delete" data-delete="${esc(p.id)}">Delete</button></div></div>`).join(""):'<p class="empty-admin">No products yet. Add your first saree using the form.</p>';
  list.querySelectorAll("[data-edit]").forEach(b=>b.addEventListener("click",()=>editProduct(b.dataset.edit)));
  list.querySelectorAll("[data-toggle]").forEach(b=>b.addEventListener("click",()=>{const a=getProducts(),p=a.find(x=>x.id===b.dataset.toggle);p.status=p.status==="sold"?"available":"sold";saveProducts(a);renderAdmin();}));
  list.querySelectorAll("[data-delete]").forEach(b=>b.addEventListener("click",()=>{if(confirm("Delete this product?")){saveProducts(getProducts().filter(p=>p.id!==b.dataset.delete));renderAdmin();}}));
 }
 function editProduct(id){
  const p=getProducts().find(x=>x.id===id);if(!p)return;
  document.getElementById("editId").value=p.id;document.getElementById("pName").value=p.name;document.getElementById("pPrice").value=p.price;document.getElementById("pCategory").value=p.category;document.getElementById("pFabric").value=p.fabric||"";document.getElementById("pColour").value=p.colour||"";document.getElementById("pLength").value=p.length||"";document.getElementById("pBlouse").value=p.blouse||"Not specified";document.getElementById("pStatus").value=p.status;document.getElementById("pDescription").value=p.description||"";document.getElementById("pImage").value=p.image&&p.image.startsWith("data:")?"":p.image;chosenImage=p.image&&p.image.startsWith("data:")?p.image:"";
  document.getElementById("formTitle").textContent="Edit saree";document.getElementById("saveProductBtn").textContent="Update product";document.getElementById("cancelEditBtn").classList.remove("hidden");document.getElementById("productMessage").textContent="";window.scrollTo({top:0,behavior:"smooth"});
 }
 document.getElementById("exportBtn").addEventListener("click",()=>{const blob=new Blob([JSON.stringify(getProducts(),null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="our-village-products-backup.json";a.click();URL.revokeObjectURL(a.href);});
 document.getElementById("importFile").addEventListener("change",e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const data=JSON.parse(r.result);if(!Array.isArray(data)||!data.every(p=>p.id&&p.name))throw Error();saveProducts(data);renderAdmin();alert("Backup imported successfully.");}catch(err){alert("Invalid backup file.");}};r.readAsText(f);e.target.value="";});
}
document.addEventListener("DOMContentLoaded",async()=>{
 // On first visit, load the published catalogue from data/products.json.
 // Admin edits remain in this browser's localStorage until a real backend is connected.
 try {
  if(!localStorage.getItem(STORAGE_KEY)) {
   const response=await fetch("./data/products.json");
   if(response.ok) {
    const products=await response.json();
    if(Array.isArray(products)) localStorage.setItem(STORAGE_KEY,JSON.stringify(products));
   }
  }
 } catch(error) { console.warn("Could not load data/products.json; using sample products.",error); }
 bindWhatsApp();initCatalogue();initProductPage();initAdmin();
 const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();
 const toggle=document.getElementById("menuToggle"),nav=document.getElementById("mainNav");if(toggle&&nav)toggle.addEventListener("click",()=>nav.classList.toggle("open"));
});