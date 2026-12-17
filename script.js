// ============ DATA ============
const PK=[
 {id:"p1",name:"Full Body Checkup - Basic",n:60,price:999,mrp:2199,fast:"10-12 hrs",tat:"24 hrs",tag:"Most booked",inc:["Complete blood count","Liver and kidney function","Lipid profile, sugar, thyroid"]},
 {id:"p2",name:"Full Body Checkup - Advanced",n:85,price:1799,mrp:3999,fast:"10-12 hrs",tat:"48 hrs",tag:"Best value",inc:["All Basic tests","Vitamin D and B12","Iron studies, HbA1c"]},
 {id:"p3",name:"Diabetes Care Package",n:35,price:799,mrp:1799,fast:"8-10 hrs",tat:"24 hrs",tag:"Popular",inc:["Fasting glucose, HbA1c","Kidney function","Lipid profile, urine sugar"]},
 {id:"p4",name:"Heart Health Package",n:40,price:1299,mrp:2999,fast:"10-12 hrs",tat:"48 hrs",tag:"Heart",inc:["Lipid profile, ApoB","hs-CRP, homocysteine","Liver and kidney function"]},
 {id:"p5",name:"Women's Wellness Package",n:70,price:1999,mrp:4299,fast:"10-12 hrs",tat:"48 hrs",tag:"Women",inc:["Thyroid and hormones","Iron, calcium, vitamins","Complete blood count"]},
 {id:"p6",name:"Senior Citizen Package",n:90,price:2499,mrp:5499,fast:"10-12 hrs",tat:"48 hrs",tag:"Age 60+",inc:["Heart and kidney markers","Vitamin D, B12, calcium","PSA or hormone panel"]}];
const TS=[
 {id:"t1",name:"Complete Blood Count (CBC)",cat:"Blood",price:249,mrp:499,fast:0,tat:"24 hrs"},
 {id:"t2",name:"Fasting Blood Sugar",cat:"Diabetes",price:99,mrp:210,fast:1,tat:"12 hrs"},
 {id:"t3",name:"HbA1c (3-month sugar)",cat:"Diabetes",price:299,mrp:550,fast:0,tat:"24 hrs"},
 {id:"t4",name:"Thyroid Profile (T3, T4, TSH)",cat:"Thyroid",price:349,mrp:700,fast:0,tat:"24 hrs"},
 {id:"t5",name:"TSH",cat:"Thyroid",price:179,mrp:350,fast:0,tat:"24 hrs"},
 {id:"t6",name:"Lipid Profile",cat:"Heart",price:399,mrp:800,fast:1,tat:"24 hrs"},
 {id:"t7",name:"Vitamin D (25-OH)",cat:"Vitamins",price:549,mrp:1100,fast:0,tat:"24 hrs"},
 {id:"t8",name:"Vitamin B12",cat:"Vitamins",price:449,mrp:900,fast:0,tat:"24 hrs"},
 {id:"t9",name:"Dengue NS1 Antigen",cat:"Fever",price:599,mrp:1000,fast:0,tat:"12 hrs"},
 {id:"t10",name:"Typhoid (Widal) Test",cat:"Fever",price:199,mrp:400,fast:0,tat:"24 hrs"},
 {id:"t11",name:"Liver Function Test (LFT)",cat:"Blood",price:449,mrp:900,fast:1,tat:"24 hrs"},
 {id:"t12",name:"Kidney Function Test (KFT)",cat:"Blood",price:499,mrp:950,fast:0,tat:"24 hrs"},
 {id:"t13",name:"Iron Studies",cat:"Women",price:699,mrp:1300,fast:1,tat:"24 hrs"},
 {id:"t14",name:"Cardiac Risk Markers",cat:"Heart",price:899,mrp:1800,fast:1,tat:"48 hrs"}];
const CATS=["All","Blood","Diabetes","Thyroid","Heart","Vitamins","Fever","Women"];
const SLOTS=["06:00 - 07:00 AM","07:00 - 08:00 AM","08:00 - 09:00 AM","09:00 - 10:00 AM","10:00 - 11:00 AM","11:00 AM - 12:00 PM"];
const STEPS=["Booked","Collector assigned","Sample collected","Testing","Report ready"];
const PARAMS=[["Hemoglobin","g/dL",13,17],["WBC count","/µL",4000,11000],["Platelets","/µL",150000,410000],["Fasting glucose","mg/dL",70,100],["HbA1c","%",4,5.6],["Total cholesterol","mg/dL",125,200],["Triglycerides","mg/dL",50,150],["Vitamin D","ng/mL",30,100],["Vitamin B12","pg/mL",200,900],["TSH","µIU/mL",0.4,4]];
const COUPONS={HEALTH10:"10% off your order",FIRST100:"Rs. 100 off on orders of Rs. 500 or more"};

// ============ HELPERS / STATE ============
const $=s=>document.querySelector(s);
const ld=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const rs=n=>"₹"+Number(n).toLocaleString("en-IN");
const find=id=>PK.find(x=>x.id===id)||TS.find(x=>x.id===id);
const off=x=>Math.round(100-x.price/x.mrp*100);
let S={view:"home",q:"",cat:"All",coupon:"",metric:"weight",ckDate:"",ckSlot:"",tab:"log",mode:"pw",next:"",otp:"",otpPhone:"",otpSent:0,dq:"",dspec:"",dcity:"",dsort:"",dsaved:false,bd:null,bdate:"",bdl:"",bslot:"",editM:""};
let users=ld("users",[]),me=ld("session",null);
const K=k=>me?k+"_"+me.id:k+"_guest";
let cart=ld("cart",[]),pin=ld("pin",""),orders,members,vitals,favs;
function loadUser(){orders=ld(K("orders"),[]);members=ld(K("members"),[]);vitals=ld(K("vitals"),[]);favs=ld(K("favs"),[])}
loadUser();
const hp=s=>{let h=5381;for(const c of s)h=(h*33)^c.charCodeAt(0);return String(h>>>0)};

function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("show");clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove("show"),2400)}
function askConfirm(text,yes){
  $("#mbox").innerHTML=`<p style="font-weight:700;margin-bottom:14px">${text}</p><button class="btn" id="cy">Yes</button> <button class="btn alt" onclick="closeModal()">No, keep it</button>`;
  $("#modal").classList.add("open");$("#cy").onclick=()=>{closeModal();yes()};
}
function openModal(h){$("#mbox").innerHTML=h;$("#modal").classList.add("open")}
function closeModal(){$("#modal").classList.remove("open")}

// ============ NAV / ROUTER ============
function go(v){if((v==="orders"||v==="tracker"||v==="profile")&&!me){S.next=v;toast("Please login to continue");v="login"}
  if(v==="login"&&me)v="home";
  S.view=v;closeCart();closeModal();render();window.scrollTo(0,0)}
function drawNav(){
  const b=(v,t)=>`<button class="${S.view===v?"on":""}" onclick="go('${v}')">${t}</button>`;
  $("#nav").innerHTML=b("home","Home")+b("doctors","Consult doctors")+b("orders","My orders"+(orders.length?" ("+orders.length+")":""))+b("tracker","Health tracker")+(me?b("profile","My profile"):"");
  $("#cc").textContent=cart.length;
  $("#acct").innerHTML=me?`<span style="font-weight:700">👤 ${esc(me.name.split(" ")[0])}</span> <button class="btn alt sm" onclick="logout()">Logout</button>`:`<button class="btn alt sm" onclick="S.tab='log';go('login')">Login</button>`;
}
function render(){drawNav();({home:viewHome,orders:viewOrders,tracker:viewTracker,login:viewLogin,doctors:viewDoctors,profile:viewProfile})[S.view]();if(S.view==="home")renderLists()}

// ============ HOME ============
function viewHome(){
  $("#main").innerHTML=`
  <div class="hero"><div class="wrap hg"><div>
    <h1>Lab tests at your <span>doorstep</span></h1>
    <p class="lead">Book blood tests and full body checkups online. Pick a morning slot and our collector visits your home. Get your report on your phone.</p>
    <input id="q" placeholder="🔎  Search tests or packages (e.g. thyroid, vitamin D)" value="${esc(S.q)}" oninput="S.q=this.value;renderLists()" onkeydown="if(event.key==='Enter')$('#tests').scrollIntoView({behavior:'smooth'})">
    <div class="pinrow"><input id="pin" maxlength="6" inputmode="numeric" placeholder="Enter pincode" value="${esc(pin)}"><button class="btn" onclick="checkPin()">Check availability</button><span id="pinMsg" class="mu"></span></div>
    <div class="badges"><span>🏠 Free collection above ₹500</span><span>⏱ Reports in 24-48 hrs</span><span>👨‍👩‍👧 Family profiles</span></div>
  </div><div class="hcard"><h3 style="margin-bottom:6px">How it works</h3>
    <div class="step"><i>🧪</i><div><b>Book a test</b><div class="mu">Choose tests or a package</div></div></div>
    <div class="step"><i>🏠</i><div><b>Home sample collection</b><div class="mu">Pick your date and time slot</div></div></div>
    <div class="step"><i>📄</i><div><b>Get your report</b><div class="mu">Digital report with normal range flags</div></div></div>
  </div></div></div>
  <section id="packages"><div class="wrap"><h2>Popular health packages</h2><p class="mu">Complete checkups at special prices</p><div class="grid" id="pk"></div></div></section>
  <section style="padding-bottom:0"><div class="wrap"><div class="sp"><div><h2>Need to talk to a doctor?</h2><p style="opacity:.9">Book a clinic visit or a video consultation with specialists near you.</p></div><button class="btn" onclick="go('doctors')">Consult a doctor</button></div></div></section>
  <section id="tests" style="background:#fff;margin-top:36px"><div class="wrap"><h2>Individual lab tests</h2><p class="mu" id="cnt"></p>
    <div class="chips" id="chips"></div><div class="grid" id="ts"></div></div></section>
  <section><div class="wrap"><h2>Why HealthNest</h2><div class="why">
    <div>🏠<b>Sample from home</b><span class="mu">Book a slot and the collector comes to you.</span></div>
    <div>📱<b>Digital reports</b><span class="mu">View and print reports with range flags.</span></div>
    <div>👨‍👩‍👧<b>Family profiles</b><span class="mu">Save members and book for everyone.</span></div>
    <div>❤️<b>Health tracker</b><span class="mu">Track weight, BP and sugar over time.</span></div></div>
    <h2 style="margin-top:30px">Frequently asked questions</h2>
    <details><summary>Do I need to fast before the test?</summary><p class="mu" style="margin-top:6px">Some tests, such as sugar and lipid profile, need 8-12 hours of fasting. We show this on every test and package.</p></details>
    <details><summary>How long do reports take?</summary><p class="mu" style="margin-top:6px">Most reports are ready in 24-48 hours after the sample is collected.</p></details>
    <details><summary>Can I book for my family?</summary><p class="mu" style="margin-top:6px">Yes. Add family members at checkout and pick who the test is for.</p></details>
    <details><summary>Can I cancel an order?</summary><p class="mu" style="margin-top:6px">Yes, from My orders, any time before the sample is collected.</p></details>
  </div></section>`;
}
function checkPin(){
  const v=$("#pin").value.trim(),m=$("#pinMsg");
  if(!/^\d{6}$/.test(v)){m.style.color="var(--red)";m.textContent="Enter a valid 6-digit pincode.";return}
  pin=v;sv("pin",v);m.style.color="var(--grn)";m.textContent="✓ Home collection is available at "+v+" (demo)";
}
const cbtn=id=>cart.includes(id)?`<button class="btn on" onclick="tog('${id}')">✓ Added · Remove</button>`:`<button class="btn" onclick="tog('${id}')">Add to cart</button>`;
function renderLists(){
  if(!$("#pk"))return;
  const q=S.q.toLowerCase(),m=x=>x.name.toLowerCase().includes(q)||(x.inc||[]).join(" ").toLowerCase().includes(q);
  const pk=PK.filter(m),ts=TS.filter(t=>m(t)&&(S.cat==="All"||t.cat===S.cat));
  $("#pk").innerHTML=pk.length?pk.map(p=>`<div class="card"><span class="tag">${p.tag}</span><h3>${p.name}</h3>
    <div class="mu">${p.n} tests · ${p.fast?"Fasting "+p.fast:"No fasting"} · Report in ${p.tat}</div>
    <ul>${p.inc.map(i=>`<li>${i}</li>`).join("")}</ul>
    <div class="pr"><b>${rs(p.price)}</b><s>${rs(p.mrp)}</s><em>${off(p)}% off</em></div>${cbtn(p.id)}</div>`).join(""):`<div class="empty">No packages match your search.</div>`;
  $("#chips").innerHTML=CATS.map(c=>`<button class="chip ${S.cat===c?"on":""}" onclick="S.cat='${c}';renderLists()">${c}</button>`).join("");
  $("#cnt").textContent=ts.length+" tests"+(S.q?` matching "${S.q}"`:"");
  $("#ts").innerHTML=ts.length?ts.map(t=>`<div class="card"><h3>${t.name}</h3>
    <div class="mu">${t.cat} · ${t.fast?"Fasting needed":"No fasting"} · Report in ${t.tat}</div>
    <div class="trow"><div class="pr"><b>${rs(t.price)}</b><s>${rs(t.mrp)}</s></div>${cbtn(t.id)}</div></div>`).join(""):`<div class="empty">No tests match. Try another word or category.</div>`;
}
function tog(id){
  const i=cart.indexOf(id);
  if(i>=0){cart.splice(i,1);toast("Removed from cart")}else{cart.push(id);toast("Added to cart")}
  sv("cart",cart);drawNav();renderLists();if($("#drawer").classList.contains("open"))drawCart();
}

// ============ CART ============
function totals(){
  const sub=cart.reduce((s,id)=>s+find(id).price,0);let d=0;
  if(S.coupon==="HEALTH10")d=Math.round(sub*.1);
  if(S.coupon==="FIRST100"&&sub>=500)d=100;
  const fee=cart.length&&sub-d<500?75:0;
  return {sub,d,fee,total:Math.max(0,sub-d+fee)};
}
function openCart(){drawCart();$("#drawer").classList.add("open")}
function closeCart(){$("#drawer").classList.remove("open")}
function drawCart(){
  const t=totals();
  $("#drawer").innerHTML=`<div class="dh"><h3>Your cart</h3><button class="x" onclick="closeCart()">✕</button></div>
  <div class="db">${cart.length?cart.map(id=>{const x=find(id);return `<div class="ci"><span>${x.name}<br><span class="mu">${x.n?x.n+" tests":x.cat}</span></span><span><b>${rs(x.price)}</b> <button class="x" onclick="tog('${id}')">🗑</button></span></div>`}).join("")+
  `<label>Coupon code</label><div style="display:flex;gap:8px"><input id="cp" placeholder="HEALTH10 or FIRST100" value="${S.coupon}"><button class="btn alt" onclick="applyCoupon()">Apply</button></div>`:
  `<div class="empty">Your cart is empty.<br><br><button class="btn" onclick="go('home');closeCart()">Browse tests</button></div>`}</div>
  ${cart.length?`<div class="df"><div class="tl"><span>Subtotal</span><span>${rs(t.sub)}</span></div>
  ${t.d?`<div class="tl" style="color:var(--grn)"><span>Coupon ${S.coupon}</span><span>- ${rs(t.d)}</span></div>`:""}
  <div class="tl"><span>Home collection</span><span>${t.fee?rs(t.fee):"FREE"}</span></div>
  <div class="tl big"><span>Total</span><span>${rs(t.total)}</span></div>
  <button class="btn full" style="margin-top:10px" onclick="checkout()">Proceed to book</button></div>`:""}`;
}
function applyCoupon(){
  const c=$("#cp").value.trim().toUpperCase(),sub=totals().sub;
  if(!COUPONS[c]){S.coupon="";toast("Invalid coupon code")}
  else if(c==="FIRST100"&&sub<500){S.coupon="";toast("Add tests worth ₹500 or more for this coupon")}
  else{S.coupon=c;toast("Coupon applied: "+COUPONS[c])}
  drawCart();
}

// ============ CHECKOUT ============
function checkout(){
  if(!cart.length)return;
  if(!me){S.next="checkout";closeCart();toast("Please login to book");return go("login")}
  S.ckDate="";S.ckSlot="";
  const days=[1,2,3,4,5].map(n=>{const d=new Date(Date.now()+864e5*n);return d.toLocaleDateString("en-IN",{weekday:"short",day:"numeric",month:"short"})});
  const fasting=cart.some(id=>find(id).fast||find(id).fast==="");
  closeCart();
  openModal(`<div class="trow"><h2>Book home collection</h2><button class="x" onclick="closeModal()">✕</button></div>
  <label>Test is for</label><select id="ckM" onchange="$('#newM').style.display=this.value==='new'?'block':'none'">
    ${members.map(m=>`<option value="${m.id}">${esc(m.name)} (${m.age} yrs, ${m.gender})</option>`).join("")}<option value="new">+ Add new member</option></select>
  <div id="newM" style="display:${members.length?"none":"block"}"><div class="two"><input id="mN" placeholder="Full name" value="${esc(me.name)}"><input id="mA" type="number" min="1" max="120" placeholder="Age"></div>
    <select id="mG" style="margin-top:8px"><option>Male</option><option>Female</option><option>Other</option></select></div>
  <label>Mobile number</label><input id="ckP" maxlength="10" inputmode="numeric" placeholder="10-digit mobile number" value="${me.phone}">
  <label>Address</label><textarea id="ckA" rows="2" placeholder="House no, street, area"></textarea>
  <label>Pincode</label><input id="ckZ" maxlength="6" inputmode="numeric" value="${esc(pin)}">
  <label>Collection date</label><div class="chips" style="margin:0">${days.map(d=>`<button class="chip" data-k="d" onclick="pick('d',this)">${d}</button>`).join("")}</div>
  <label>Time slot</label><div class="chips" style="margin:0">${SLOTS.map(s=>`<button class="chip" data-k="s" onclick="pick('s',this)">${s}</button>`).join("")}</div>
  ${fasting?`<p class="mu" style="margin-top:6px">Your cart has fasting tests. An early morning slot is best. Eat nothing for 8-12 hours before, water is fine.</p>`:""}
  <label>Payment</label><select id="ckPay"><option>Pay online (demo)</option><option>Pay cash at collection</option></select>
  <div class="tl big" style="margin-top:14px"><span>Amount payable</span><span>${rs(totals().total)}</span></div>
  <button class="btn full" style="margin-top:10px" onclick="placeOrder()">Confirm booking</button><div id="ckMsg" style="color:var(--red);margin-top:8px;font-weight:600"></div>`);
}
function pick(k,el){
  S[k==="d"?"ckDate":"ckSlot"]=el.textContent;
  document.querySelectorAll(`.chip[data-k=${k}]`).forEach(c=>c.classList.toggle("on",c===el));
}
function placeOrder(){
  const e=m=>($("#ckMsg").textContent=m),sel=$("#ckM").value;let mem;
  if(sel==="new"){
    const n=$("#mN").value.trim(),a=+$("#mA").value;
    if(!n)return e("Enter the member's name.");
    if(!(a>=1&&a<=120))return e("Enter a valid age.");
    mem={id:"m"+Date.now(),name:n,age:a,gender:$("#mG").value};members.push(mem);
  }else mem=members.find(m=>m.id===sel);
  const ph=$("#ckP").value.trim(),ad=$("#ckA").value.trim(),pz=$("#ckZ").value.trim();
  if(!/^\d{10}$/.test(ph))return e("Enter a valid 10-digit mobile number.");
  if(ad.length<8)return e("Enter your full address.");
  if(!/^\d{6}$/.test(pz))return e("Enter a valid 6-digit pincode.");
  if(!S.ckDate)return e("Choose a collection date.");
  if(!S.ckSlot)return e("Choose a time slot.");
  sv(K("members"),members);pin=pz;sv("pin",pz);
  const t=totals();
  orders.unshift({id:"HN"+String(Date.now()).slice(-7),items:cart.map(id=>({id,name:find(id).name})),member:mem,phone:ph,addr:ad,pin:pz,date:S.ckDate,slot:S.ckSlot,pay:$("#ckPay").value,total:t.total,step:0});
  sv(K("orders"),orders);cart=[];sv("cart",cart);S.coupon="";
  toast("Booking confirmed!");go("orders");
}

// ============ LOGIN / REGISTER ============
function viewLogin(){
  const reg=S.tab==="reg",otp=S.mode==="otp";
  const pw=(id,ph)=>`<div class="pw"><input id="${id}" type="password" placeholder="${ph}"><button class="x" type="button" onclick="togPw('${id}')">👁</button></div>`;
  const regF=`<div onkeydown="if(event.key==='Enter')doRegister()"><label>Full name</label><input id="rN" placeholder="Your name">
    <label>Mobile number</label><input id="rP" maxlength="10" inputmode="numeric" placeholder="10-digit mobile number">
    <label>Password</label>${pw("rW","At least 6 characters")}<label>Confirm password</label>${pw("rC","Re-enter password")}
    <button class="btn full" style="margin-top:14px" onclick="doRegister()">Create account</button></div>`;
  const pwF=`<div onkeydown="if(event.key==='Enter')doLogin()"><label>Mobile number</label><input id="lP" maxlength="10" inputmode="numeric" placeholder="10-digit mobile number">
    <label>Password</label>${pw("lW","Your password")}
    <button class="btn full" style="margin-top:14px" onclick="doLogin()">Login</button>
    <div class="trow"><button class="lnk" onclick="S.mode='otp';viewLogin()">Login with OTP instead</button><button class="lnk" onclick="toast('Demo: use Login with OTP to get in')">Forgot password?</button></div></div>`;
  const otpF=`<div><label>Mobile number</label><input id="oP" maxlength="10" inputmode="numeric" placeholder="Registered mobile number" value="${esc(S.otpPhone)}" ${S.otpSent?"readonly":""}>
    ${S.otpSent?`<div class="otpbox">📩 Demo mode: no SMS is sent. Your OTP is <b style="font-size:1.1rem;letter-spacing:3px">${S.otp}</b></div>
    <label>Enter OTP</label><input id="oC" maxlength="4" inputmode="numeric" placeholder="4-digit OTP" onkeydown="if(event.key==='Enter')verifyOtp()">
    <button class="btn full" style="margin-top:14px" onclick="verifyOtp()">Verify and login</button>
    <button class="lnk" onclick="S.otpSent=0;viewLogin()">Change number</button>`:
    `<button class="btn full" style="margin-top:14px" onclick="sendOtp()">Send OTP</button>`}
    <div><button class="lnk" onclick="S.mode='pw';S.otpSent=0;viewLogin()">Use password instead</button></div></div>`;
  $("#main").innerHTML=`<section><div class="wrap"><div class="auth">
    <div class="aside"><h2>Welcome to Health<b style="color:var(--o)">Nest</b></h2><p style="margin-top:6px">Book lab tests, track orders and view your reports in one place.</p>
      <ul><li>🏠 Home sample collection</li><li>📄 Digital reports with range flags</li><li>👨‍👩‍👧 Family member profiles</li><li>❤️ Personal health tracker</li></ul></div>
    <div class="aform"><div class="tabs"><button class="${reg?"":"on"}" onclick="S.tab='log';viewLogin()">Login</button><button class="${reg?"on":""}" onclick="S.tab='reg';viewLogin()">Create account</button></div>
      ${reg?regF:otp?otpF:pwF}<div id="aMsg" class="amsg"></div></div></div></div></section>`;
}
function togPw(id){const e=$("#"+id);e.type=e.type==="password"?"text":"password"}
const amsg=m=>($("#aMsg").textContent=m);
const validPhone=p=>/^[6-9]\d{9}$/.test(p);
function finishLogin(u){
  me={id:u.id,name:u.name,phone:u.phone};sv("session",me);loadUser();
  toast("Welcome, "+u.name.split(" ")[0]+"!");
  const n=S.next;S.next="";S.otpSent=0;
  if(n==="checkout"){go("home");checkout()}else if(n.startsWith("doc:")){go("doctors");bookDoc(+n.slice(4))}else go(n||"home");
}
function doRegister(){
  const n=$("#rN").value.trim(),p=$("#rP").value.trim(),w=$("#rW").value,c=$("#rC").value;
  if(n.length<2)return amsg("Enter your full name.");
  if(!validPhone(p))return amsg("Enter a valid 10-digit mobile number.");
  if(w.length<6)return amsg("Password must be at least 6 characters.");
  if(w!==c)return amsg("Passwords do not match.");
  if(users.some(u=>u.phone===p))return amsg("This number is already registered. Please login.");
  const u={id:"u"+Date.now(),name:n,phone:p,pw:hp(w)};users.push(u);sv("users",users);finishLogin(u);
}
function doLogin(){
  const p=$("#lP").value.trim(),w=$("#lW").value;
  if(!validPhone(p)||!w)return amsg("Enter your mobile number and password.");
  const u=users.find(x=>x.phone===p&&x.pw===hp(w));
  if(!u)return amsg("Wrong mobile number or password.");
  finishLogin(u);
}
function sendOtp(){
  const p=$("#oP").value.trim();
  if(!validPhone(p))return amsg("Enter a valid 10-digit mobile number.");
  if(!users.some(u=>u.phone===p))return amsg("No account found for this number. Please create an account.");
  S.otpPhone=p;S.otp=String(1000+Math.floor(Math.random()*9000));S.otpSent=1;viewLogin();
}
function verifyOtp(){
  if($("#oC").value.trim()!==S.otp)return amsg("Incorrect OTP. Please try again.");
  finishLogin(users.find(u=>u.phone===S.otpPhone));
}
function logout(){askConfirm("Logout from HealthNest?",()=>{me=null;sv("session",null);loadUser();go("home");toast("Logged out")})}

// ============ DOCTORS ============
const DOCS=[
 {id:1,name:"Dr. Ananya Reddy",spec:"Cardiologist",clinic:"Heartcare Clinic",city:"Kurnool",lat:15.835,lng:78.048,fee:600,exp:12,rating:4.8},
 {id:2,name:"Dr. Rahul Sharma",spec:"Dermatologist",clinic:"SkinFirst Clinic",city:"Hyderabad",lat:17.4156,lng:78.4347,fee:500,exp:8,rating:4.5},
 {id:3,name:"Dr. Meera Nair",spec:"Pediatrician",clinic:"Little Steps Children's Clinic",city:"Kurnool",lat:15.823,lng:78.044,fee:400,exp:10,rating:4.7},
 {id:4,name:"Dr. Suresh Kumar",spec:"Orthopedic",clinic:"BoneWell Ortho Centre",city:"Bengaluru",lat:12.9784,lng:77.6408,fee:700,exp:15,rating:4.6},
 {id:5,name:"Dr. Priya Singh",spec:"General Physician",clinic:"City Family Clinic",city:"Hyderabad",lat:17.4483,lng:78.3915,fee:300,exp:6,rating:4.3},
 {id:6,name:"Dr. Venkat Rao",spec:"ENT Specialist",clinic:"ClearHear ENT Clinic",city:"Kurnool",lat:15.818,lng:78.03,fee:450,exp:9,rating:4.4},
 {id:7,name:"Dr. Lakshmi Devi",spec:"Gynecologist",clinic:"Motherhood Women's Clinic",city:"Kurnool",lat:15.829,lng:78.039,fee:500,exp:14,rating:4.8},
 {id:8,name:"Dr. Arjun Menon",spec:"Neurologist",clinic:"NeuroCare Centre",city:"Bengaluru",lat:12.935,lng:77.625,fee:900,exp:16,rating:4.7},
 {id:9,name:"Dr. Fatima Khan",spec:"Psychiatrist",clinic:"MindWell Clinic",city:"Hyderabad",lat:17.425,lng:78.45,fee:800,exp:11,rating:4.6},
 {id:10,name:"Dr. Kiran Babu",spec:"Dentist",clinic:"SmileBright Dental",city:"Kurnool",lat:15.826,lng:78.036,fee:300,exp:7,rating:4.5},
 {id:11,name:"Dr. Sandeep Verma",spec:"Diabetologist",clinic:"SugarCare Clinic",city:"Vijayawada",lat:16.51,lng:80.64,fee:500,exp:13,rating:4.6},
 {id:12,name:"Dr. Anitha Raj",spec:"Pulmonologist",clinic:"BreatheWell Clinic",city:"Chennai",lat:13.04,lng:80.25,fee:700,exp:12,rating:4.5},
 {id:13,name:"Dr. Rohan Mehta",spec:"Gastroenterologist",clinic:"DigestCare Centre",city:"Mumbai",lat:19.05,lng:72.84,fee:900,exp:14,rating:4.7},
 {id:14,name:"Dr. Neha Gupta",spec:"Ophthalmologist",clinic:"ClearVision Eye Clinic",city:"Delhi",lat:28.61,lng:77.22,fee:600,exp:9,rating:4.4},
 {id:15,name:"Dr. Ramesh Naidu",spec:"Urologist",clinic:"UroCare Clinic",city:"Visakhapatnam",lat:17.72,lng:83.3,fee:650,exp:15,rating:4.5},
 {id:16,name:"Dr. Swathi Reddy",spec:"Dietitian",clinic:"NutriLife Clinic",city:"Hyderabad",lat:17.44,lng:78.38,fee:350,exp:5,rating:4.6},
 {id:17,name:"Dr. Imran Ali",spec:"General Physician",clinic:"HealthFirst Clinic",city:"Vijayawada",lat:16.5,lng:80.65,fee:300,exp:8,rating:4.3},
 {id:18,name:"Dr. Divya Krishnan",spec:"Pediatrician",clinic:"KidsFirst Hospital",city:"Chennai",lat:13.08,lng:80.27,fee:450,exp:10,rating:4.7}];
const DSLOTS=["09:00 AM","09:30 AM","10:00 AM","10:30 AM","11:00 AM","02:00 PM","02:30 PM","03:00 PM","03:30 PM","04:00 PM"];
let appts=ld("appts",[]),loc=null;
const isoL=d=>new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().split("T")[0];
const stars=n=>"★".repeat(Math.round(n))+"☆".repeat(5-Math.round(n));

function dist(d){
  if(!loc)return 1e9;
  const R=6371,q=x=>x*Math.PI/180,a=q(d.lat-loc.lat),b=q(d.lng-loc.lng);
  return 2*R*Math.asin(Math.sqrt(Math.sin(a/2)**2+Math.cos(q(loc.lat))*Math.cos(q(d.lat))*Math.sin(b/2)**2));
}
function nearMe(){
  if(!navigator.geolocation)return toast("Location is not supported. Use the city filter.");
  toast("Finding your location...");
  navigator.geolocation.getCurrentPosition(p=>{loc={lat:p.coords.latitude,lng:p.coords.longitude};S.dsort="near";toast("Showing nearest doctors");viewDoctors()},
    e=>toast("Could not get location ("+(e.code===1?"permission denied":"unavailable")+"). Use the city filter."),{timeout:10000});
}
function directions(id){const d=DOCS.find(x=>x.id===id);if(d)window.open("https://www.google.com/maps/dir/?api=1&destination="+d.lat+","+d.lng,"_blank")}
function toggleFav(id){
  if(!me){S.next="doctors";toast("Please login to save doctors");return go("login")}
  favs=favs.includes(id)?favs.filter(x=>x!==id):[...favs,id];sv(K("favs"),favs);renderDocs();
}
function viewDoctors(){
  const sp=[...new Set(DOCS.map(d=>d.spec))],ci=[...new Set(DOCS.map(d=>d.city))];
  const op=(arr,cur)=>arr.map(x=>`<option ${cur===x?"selected":""}>${x}</option>`).join("");
  $("#main").innerHTML=`<section><div class="wrap"><h2>Consult a doctor</h2><p class="mu">Book a clinic visit or a video consultation</p>
  <div class="dfil"><input placeholder="Search doctor name" value="${esc(S.dq)}" oninput="S.dq=this.value;renderDocs()">
   <select onchange="S.dspec=this.value;renderDocs()"><option value="">All specialties</option>${op(sp,S.dspec)}</select>
   <select onchange="S.dcity=this.value;renderDocs()"><option value="">All cities</option>${op(ci,S.dcity)}</select>
   <select onchange="S.dsort=this.value;if(this.value==='near'&&!loc)nearMe();else renderDocs()">${[["","Sort by"],["rating","Top rated"],["fee","Lowest fee"],["exp","Most experience"],["near","Nearest to me"]].map(([v,l])=>`<option value="${v}" ${S.dsort===v?"selected":""}>${l}</option>`).join("")}</select>
   <button class="btn alt" onclick="nearMe()">📍 Use my location</button>
   <button class="chip ${S.dsaved?"on":""}" onclick="S.dsaved=!S.dsaved;viewDoctors()">♥ Saved</button></div>
  <div class="grid" id="dg"></div></div></section>`;
  renderDocs();
}
function renderDocs(){
  const q=S.dq.toLowerCase(),s=S.dsort;
  let l=DOCS.filter(d=>d.name.toLowerCase().includes(q)&&(!S.dspec||d.spec===S.dspec)&&(!S.dcity||d.city===S.dcity)&&(!S.dsaved||favs.includes(d.id)));
  if(s==="rating")l.sort((a,b)=>b.rating-a.rating);
  if(s==="fee")l.sort((a,b)=>a.fee-b.fee);
  if(s==="exp")l.sort((a,b)=>b.exp-a.exp);
  if(s==="near"&&loc)l.sort((a,b)=>dist(a)-dist(b));
  $("#dg").innerHTML=l.length?l.map(d=>{const k=dist(d);return `<div class="card">
    <button class="heart" title="Save doctor" onclick="toggleFav(${d.id})">${favs.includes(d.id)?"♥":"♡"}</button>
    <h3 style="padding-right:28px">${d.name}</h3><div class="spec">${d.spec}</div>
    <div class="mu">${d.clinic}, ${d.city} · ${d.exp} yrs experience</div>
    <div><span class="stars">${stars(d.rating)}</span> <span class="mu">${d.rating} · Fee ${rs(d.fee)}</span></div>
    ${k<1e8?`<div><b>${k<10?k.toFixed(1):Math.round(k)} km away</b> <span class="mu">(straight line)</span></div>`:""}
    <div><button class="btn" onclick="bookDoc(${d.id})">Book appointment</button> <button class="btn alt" onclick="directions(${d.id})">Directions</button></div></div>`}).join(""):
    `<div class="empty">${S.dsaved?"You have not saved any doctors yet. Tap the heart on a doctor.":"No doctors match your search."}</div>`;
}
function bookDoc(id){
  if(!me){S.next="doc:"+id;toast("Please login to book");return go("login")}
  const d=DOCS.find(x=>x.id===id);S.bd=d;S.bdate="";S.bslot="";
  const days=[1,2,3,4,5,6,7].map(n=>{const x=new Date(Date.now()+864e5*n);return [isoL(x),x.toLocaleDateString("en-IN",{weekday:"short",day:"numeric",month:"short"})]});
  openModal(`<div class="trow"><h2>Book appointment</h2><button class="x" onclick="closeModal()">✕</button></div>
  <p><b>${d.name}</b><br><span class="mu">${d.spec} · ${d.clinic}, ${d.city} · Fee ${rs(d.fee)}</span></p>
  <label>Patient name</label><input id="bN" value="${esc(me.name)}">
  <label>Mobile number</label><input id="bP" maxlength="10" inputmode="numeric" value="${me.phone}">
  <label>Visit type</label><select id="bT"><option>Clinic visit</option><option>Video consultation</option></select>
  <label>Reason for visit</label><input id="bR" maxlength="80" placeholder="e.g. chest pain, skin rash, check-up">
  <label>Date</label><div class="chips" style="margin:0">${days.map(([i,l])=>`<button class="chip" data-k="bd" data-iso="${i}" onclick="pickDate(this)">${l}</button>`).join("")}</div>
  <label>Time slot</label><div class="chips" id="bs" style="margin:0"><span class="mu">Pick a date to see available slots.</span></div>
  <button class="btn full" style="margin-top:14px" onclick="confirmDoc()">Confirm booking</button><div id="bMsg" style="color:var(--red);margin-top:8px;font-weight:600"></div>`);
}
function pickDate(el){
  S.bdate=el.dataset.iso;S.bdl=el.textContent;S.bslot="";
  document.querySelectorAll('.chip[data-k=bd]').forEach(c=>c.classList.toggle("on",c===el));drawSlotsD();
}
function drawSlotsD(){
  const taken=appts.filter(a=>a.docId===S.bd.id&&a.iso===S.bdate&&a.status==="Confirmed").map(a=>a.slot);
  $("#bs").innerHTML=DSLOTS.map(s=>`<button class="chip ${S.bslot===s?"on":""}" ${taken.includes(s)?"disabled":""} onclick="S.bslot='${s}';drawSlotsD()">${s}</button>`).join("");
}
function confirmDoc(){
  const e=m=>($("#bMsg").textContent=m),n=$("#bN").value.trim(),ph=$("#bP").value.trim();
  if(!n)return e("Enter the patient name.");
  if(!/^\d{10}$/.test(ph))return e("Enter a valid 10-digit mobile number.");
  if(!S.bdate)return e("Choose a date.");
  if(!S.bslot)return e("Choose a time slot.");
  const c=a=>a.iso===S.bdate&&a.slot===S.bslot&&a.status==="Confirmed";
  if(appts.some(a=>c(a)&&a.docId===S.bd.id)){drawSlotsD();return e("That slot was just booked. Please choose another.")}
  if(appts.some(a=>c(a)&&a.userId===me.id))return e("You already have another appointment at this date and time.");
  const d=S.bd;
  appts.push({id:Date.now(),userId:me.id,docId:d.id,docName:d.name,spec:d.spec,place:d.clinic+", "+d.city,patient:n,phone:ph,iso:S.bdate,date:S.bdl,slot:S.bslot,type:$("#bT").value,reason:$("#bR").value.trim(),fee:d.fee,status:"Confirmed"});
  sv("appts",appts);toast("Appointment confirmed!");go("orders");
}
function cancelAppt(id){askConfirm("Cancel this appointment?",()=>{appts=appts.map(a=>a.id===id?{...a,status:"Cancelled"}:a);sv("appts",appts);viewOrders();toast("Appointment cancelled")})}
function apptHTML(){
  const pad=a=>a.iso+String(DSLOTS.indexOf(a.slot)).padStart(2,"0");
  const l=appts.filter(a=>a.userId===me.id).sort((a,b)=>pad(a).localeCompare(pad(b)));
  return `<h2 style="margin-top:34px">Doctor appointments</h2><p class="mu">Your upcoming and past consultations</p>`+(l.length?l.map(a=>`<div class="card" style="margin-top:14px">
    <div class="trow"><b>${a.docName}</b><span class="tag" style="${a.status==="Cancelled"?"background:#fde8e8;color:var(--red)":""}">${a.status}</span></div>
    <div class="spec">${a.spec}</div><div class="mu">${a.date}, ${a.slot} · ${a.type}${a.type==="Clinic visit"?" · "+esc(a.place):""}</div>
    <div class="mu">For ${esc(a.patient)}${a.reason?" · "+esc(a.reason):""} · Fee ${rs(a.fee)}</div>
    <div>${a.status==="Confirmed"?`${a.type==="Clinic visit"?`<button class="btn alt sm" onclick="directions(${a.docId})">Directions</button> `:""}<button class="btn red sm" onclick="cancelAppt(${a.id})">Cancel</button>`:""}</div></div>`).join(""):
    `<div class="empty">No appointments yet.<br><br><button class="btn" onclick="go('doctors')">Find a doctor</button></div>`);
}

// ============ MY PROFILE ============
function viewProfile(){
  const em=S.editM?members.find(m=>m.id===S.editM):null;
  const cnt=[[orders.length,"Lab orders"],[appts.filter(a=>a.userId===me.id).length,"Appointments"],[members.length,"Family members"],[favs.length,"Saved doctors"]];
  $("#main").innerHTML=`<section><div class="wrap">
  <div class="trow" style="justify-content:flex-start;gap:14px"><div class="av">${esc(me.name[0].toUpperCase())}</div><div><h2 style="margin:0">${esc(me.name)}</h2><p class="mu">+91 ${me.phone}</p></div></div>
  <div class="why">${cnt.map(([n,l])=>`<div><b style="font-size:1.6rem;color:var(--t)">${n}</b>${l}</div>`).join("")}</div>
  <div class="pgrid">
   <div class="card"><h3>Account details</h3><label>Full name</label><input id="pfN" value="${esc(me.name)}">
     <label>Mobile number</label><input value="${me.phone}" readonly style="background:var(--mint)">
     <div><button class="btn" style="margin-top:12px" onclick="saveProfile()">Save changes</button></div></div>
   <div class="card"><h3>Change password</h3><label>Current password</label><input id="pw0" type="password">
     <label>New password</label><input id="pw1" type="password"><label>Confirm new password</label><input id="pw2" type="password">
     <div><button class="btn" style="margin-top:12px" onclick="changePw()">Update password</button></div><div id="pwMsg" class="amsg"></div></div></div>
  <div class="card" style="margin-top:16px"><h3>Family members</h3><p class="mu">Book tests for them at checkout</p>
   ${members.length?members.map(m=>`<div class="ci"><span><b>${esc(m.name)}</b> <span class="mu">${m.age} yrs · ${m.gender}</span></span>
     <span><button class="btn alt sm" onclick="S.editM='${m.id}';viewProfile()">Edit</button> <button class="btn red sm" onclick="delMember('${m.id}')">Remove</button></span></div>`).join(""):`<div class="empty">No family members yet.</div>`}
   <h3 style="margin-top:14px">${em?"Edit member":"Add a member"}</h3>
   <div class="two"><input id="fN" placeholder="Full name" value="${em?esc(em.name):""}"><input id="fA" type="number" min="1" max="120" placeholder="Age" value="${em?em.age:""}"></div>
   <select id="fG" style="margin-top:8px">${["Male","Female","Other"].map(g=>`<option ${em&&em.gender===g?"selected":""}>${g}</option>`).join("")}</select>
   <div style="margin-top:10px"><button class="btn" onclick="saveMember()">${em?"Save member":"Add member"}</button>${em?` <button class="btn alt" onclick="S.editM='';viewProfile()">Cancel</button>`:""}</div>
   <div id="fMsg" class="amsg"></div></div></div></section>`;
}
function saveProfile(){
  const n=$("#pfN").value.trim();
  if(n.length<2)return toast("Enter your full name");
  me.name=n;sv("session",me);
  const u=users.find(x=>x.id===me.id);if(u){u.name=n;sv("users",users)}
  drawNav();viewProfile();toast("Profile updated");
}
function changePw(){
  const m=x=>($("#pwMsg").textContent=x),u=users.find(x=>x.id===me.id);
  if(!u||u.pw!==hp($("#pw0").value))return m("Current password is incorrect.");
  if($("#pw1").value.length<6)return m("New password must be at least 6 characters.");
  if($("#pw1").value!==$("#pw2").value)return m("New passwords do not match.");
  u.pw=hp($("#pw1").value);sv("users",users);viewProfile();toast("Password updated");
}
function saveMember(){
  const m=x=>($("#fMsg").textContent=x),n=$("#fN").value.trim(),a=+$("#fA").value;
  if(!n)return m("Enter the member's name.");
  if(!(a>=1&&a<=120))return m("Enter a valid age.");
  if(S.editM){const x=members.find(y=>y.id===S.editM);if(x){x.name=n;x.age=a;x.gender=$("#fG").value}}
  else members.push({id:"m"+Date.now(),name:n,age:a,gender:$("#fG").value});
  sv(K("members"),members);S.editM="";viewProfile();toast("Family members updated");
}
function delMember(id){askConfirm("Remove this family member?",()=>{members=members.filter(m=>m.id!==id);if(S.editM===id)S.editM="";sv(K("members"),members);viewProfile();toast("Member removed")})}

// ============ ORDERS ============
function viewOrders(){
  $("#main").innerHTML=`<section><div class="wrap"><h2>My orders</h2><p class="mu">Track your sample collection and download reports</p>`+
  (orders.length?orders.map((o,i)=>`<div class="card" style="margin-top:14px"><div class="trow"><b>Order ${o.id}</b>
    <span class="tag" style="${o.step<0?"background:#fde8e8;color:var(--red)":""}">${o.step<0?"Cancelled":STEPS[o.step]}</span></div>
    ${o.step>=0?`<div class="ostep">${STEPS.map((s,j)=>`<div class="${j<=o.step?"d":""}"><i>${j<=o.step?"✓":j+1}</i>${s}</div>`).join("")}</div>`:""}
    <div class="mu">${o.items.map(x=>esc(x.name)).join(", ")}</div>
    <div class="mu">For <b>${esc(o.member.name)}</b> · ${o.date}, ${o.slot} · ${esc(o.addr)} - ${o.pin}</div>
    <div class="mu">${o.pay} · <b>${rs(o.total)}</b></div>
    <div>${o.step>=0&&o.step<4?`<button class="btn alt sm" onclick="nextStep(${i})">Next step (demo)</button> `:""}
    ${o.step===4?`<button class="btn sm" onclick="report(${i})">View report</button> `:""}
    ${o.step>=0&&o.step<2?`<button class="btn red sm" onclick="cancelOrder(${i})">Cancel order</button>`:""}</div></div>`).join(""):
  `<div class="empty">No orders yet.<br><br><button class="btn" onclick="go('home')">Book your first test</button></div>`)+apptHTML()+`</div></section>`;
}
function nextStep(i){orders[i].step++;sv(K("orders"),orders);viewOrders();toast("Status: "+STEPS[orders[i].step])}
function cancelOrder(i){askConfirm("Cancel this order?",()=>{orders[i].step=-1;sv(K("orders"),orders);viewOrders();toast("Order cancelled")})}
function report(i){
  const o=orders[i];let x=+o.id.slice(2)||7;const r=()=>(x=x*16807%2147483647)/2147483647;
  const rows=PARAMS.map(([n,u,lo,hi])=>{
    let v=lo-(hi-lo)*.2+r()*(hi-lo)*1.4;v=hi>100?Math.round(v):Math.round(v*10)/10;
    const f=v<lo?["Low","lo"]:v>hi?["High","hi"]:["Normal","ok"];
    return `<tr><td>${n}</td><td><b>${v.toLocaleString("en-IN")}</b> ${u}</td><td>${lo.toLocaleString("en-IN")} - ${hi.toLocaleString("en-IN")}</td><td class="${f[1]}">${f[0]}</td></tr>`}).join("");
  openModal(`<div class="trow"><h2>Health report</h2><button class="x noprint" onclick="closeModal()">✕</button></div>
  <p class="mu">Order ${o.id} · ${esc(o.member.name)}, ${o.member.age} yrs, ${o.member.gender} · Collected ${o.date}</p>
  <div style="overflow-x:auto;margin-top:10px"><table><tr><th>Test</th><th>Result</th><th>Normal range</th><th>Status</th></tr>${rows}</table></div>
  <p class="mu" style="margin-top:10px">Sample report with random demo values. Not a medical report. Always consult a doctor.</p>
  <button class="btn noprint" style="margin-top:10px" onclick="window.print()">Print report</button>`);
}

// ============ TRACKER ============
const MET={weight:["Weight","kg"],sys:["BP systolic","mmHg"],dia:["BP diastolic","mmHg"],sugar:["Blood sugar","mg/dL"]};
function viewTracker(){
  $("#main").innerHTML=`<section><div class="wrap"><h2>Health tracker</h2><p class="mu">Log your readings and watch the trend</p>
  <div class="card" style="margin-top:14px"><div class="two" style="grid-template-columns:repeat(auto-fit,minmax(120px,1fr))">
    <div><label>Weight (kg)</label><input id="vw" type="number" step="0.1"></div><div><label>BP systolic</label><input id="vs" type="number"></div>
    <div><label>BP diastolic</label><input id="vd" type="number"></div><div><label>Sugar (mg/dL)</label><input id="vg" type="number"></div></div>
    <div><button class="btn" onclick="addVital()">Save reading</button> <span id="vm" style="color:var(--red);font-weight:600"></span></div></div>
  <div class="chips">${Object.keys(MET).map(k=>`<button class="chip ${S.metric===k?"on":""}" onclick="S.metric='${k}';viewTracker()">${MET[k][0]}</button>`).join("")}</div>
  ${chart()}
  <h3 style="margin-top:20px">Recent readings</h3>`+
  (vitals.length?`<div style="overflow-x:auto"><table><tr><th>Date</th><th>Weight</th><th>BP</th><th>Sugar</th><th></th></tr>`+
   vitals.slice(-8).reverse().map(v=>`<tr><td>${v.d}</td><td>${v.weight??"-"}</td><td>${v.sys??"-"}/${v.dia??"-"}</td><td>${v.sugar??"-"}</td><td><button class="x" onclick="delVital(${v.id})">🗑</button></td></tr>`).join("")+`</table></div>`:`<div class="empty">No readings yet.</div>`)+
  `<p class="mu" style="margin-top:10px">For tracking only. This is not medical advice.</p></div></section>`;
}
function chart(){
  const k=S.metric,pts=vitals.filter(v=>v[k]!=null).slice(-10);
  if(pts.length<2)return `<div class="empty">Add at least two ${MET[k][0].toLowerCase()} readings to see the chart.</div>`;
  const vals=pts.map(p=>p[k]),mn=Math.min(...vals),r=(Math.max(...vals)-mn)||1;
  const xy=pts.map((p,i)=>[30+i*(540/(pts.length-1)),170-((p[k]-mn)/r)*130]);
  return `<svg viewBox="0 0 600 200" class="chart"><polyline fill="none" stroke="#0f8f8a" stroke-width="3" points="${xy.map(a=>a.join(",")).join(" ")}"/>`+
   xy.map((a,i)=>`<circle cx="${a[0]}" cy="${a[1]}" r="5" fill="#ff7a1a"/><text x="${a[0]}" y="${a[1]-10}" text-anchor="middle" font-size="12" fill="#18323a">${vals[i]}</text>`).join("")+
   `<text x="8" y="194" font-size="11" fill="#64808a">${MET[k][0]} (${MET[k][1]})</text></svg>`;
}
function addVital(){
  const g=id=>$(id).value===""?null:+$(id).value,v={id:Date.now(),d:new Date().toLocaleDateString("en-IN",{day:"numeric",month:"short"}),weight:g("#vw"),sys:g("#vs"),dia:g("#vd"),sugar:g("#vg")};
  if([v.weight,v.sys,v.dia,v.sugar].every(x=>x===null||!(x>0)))return $("#vm").textContent="Enter at least one reading.";
  vitals.push(v);sv(K("vitals"),vitals);viewTracker();toast("Reading saved");
}
function delVital(id){vitals=vitals.filter(v=>v.id!==id);sv(K("vitals"),vitals);viewTracker()}

render();
