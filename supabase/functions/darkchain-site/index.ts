
Deno.serve(async (_req: Request) => new Response(`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#050a08">
<title>DARKCHAIN — Restricted Intelligence Network</title>
<style>
:root{--bg:#050a08;--panel:#0b1711;--line:#1d3b2c;--green:#00d68a;--muted:#9bb3a5;--white:#e9fff3;--red:#ff6575;--yellow:#f4c96b}
*{box-sizing:border-box}
body{margin:0;background:radial-gradient(ellipse at 75% 0%,#103323 0,transparent 40%),var(--bg);color:var(--white);font:15px Inter,system-ui,Arial}
header{display:flex;justify-content:space-between;align-items:center;gap:15px;padding:18px max(5vw,20px);border-bottom:1px solid var(--line);position:sticky;top:0;background:#050a08ed;backdrop-filter:blur(12px);z-index:5}
.brand{font-weight:900;letter-spacing:4px;color:var(--green)}
nav{display:flex;gap:15px;flex-wrap:wrap}
a,button{color:var(--green);text-decoration:none;cursor:pointer}
nav a{font-size:12px}
main{max-width:1100px;margin:auto;padding:35px 22px}
.eyebrow{color:var(--green);letter-spacing:3px;font-size:11px;font-weight:800}
.hero{padding:55px 0 40px;max-width:760px}
h1{font-size:clamp(42px,8vw,82px);line-height:.98;letter-spacing:-3px;margin:18px 0}
h1 span{color:var(--green)}
p{color:var(--muted);line-height:1.7}
.actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:20px}
.btn{border:1px solid var(--green);padding:12px 16px;border-radius:4px;background:var(--green);color:#03130b;font-weight:800}
.btn.alt{background:transparent;color:var(--green)}
.btn.danger{border-color:var(--red);color:var(--red);background:transparent}
.btn:disabled{opacity:.45;cursor:not-allowed}
section{margin:45px 0}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px}
.card{background:linear-gradient(145deg,#0d1c14,#08110c);border:1px solid var(--line);padding:20px;border-radius:8px;margin:10px 0}
.price{font-size:32px;font-weight:850;color:var(--green);margin:12px 0}
.tag{font-size:11px;color:var(--green);letter-spacing:2px}
.hidden{display:none!important}
input{width:100%;background:#050c08;border:1px solid var(--line);padding:13px;color:white;border-radius:4px;margin:7px 0 14px}
label{color:var(--muted);font-size:12px}
button:disabled{opacity:.5}
#notice{padding:14px;border:1px solid var(--line);margin:15px 0;color:var(--green);white-space:pre-wrap;overflow-wrap:anywhere}
.status{font-size:12px;font-weight:800;letter-spacing:1px}
.pending{color:var(--yellow)}.verified{color:var(--green)}.rejected{color:var(--red)}
.code{font-size:19px;letter-spacing:2px;overflow-wrap:anywhere;color:var(--green);padding:12px;background:#030906;border:1px dashed var(--green)}
.small{font-size:12px}
footer{border-top:1px solid var(--line);padding:24px;text-align:center;color:#6f897b;font-size:12px}
hr{border:0;border-top:1px solid var(--line);margin:18px 0}
</style>
</head>
<body>
<header>
<div class="brand">DARKCHAIN <small style="font-size:9px;color:#8da99a">/ DC-01</small></div>
<nav>
<a href="#overview">OVERVIEW</a>
<a href="#packages">PACKAGES</a>
<a href="#access">ACCOUNT</a>
<a href="#terminal" id="terminalNav" class="hidden">TERMINAL</a>
</nav>
</header>
<main>
<section class="hero" id="overview">
<div class="eyebrow">RESTRICTED PLATFORM ACCESS // SYSTEM ONLINE</div>
<h1>ENTER THE<br><span>DARKCHAIN</span><br>TERMINAL.</h1>
<p>A crypto-intelligence interface for exploring publicly visible blockchain activity, wallet information and digital asset data. Access is controlled by secure, time-limited activation codes.</p>
<div class="actions">
<a class="btn" href="#packages">VIEW ACCESS PACKAGES</a>
<a class="btn alt" href="#access">SIGN IN / ACTIVATE</a>
</div>
</section>

<section>
<div class="eyebrow">CAPABILITIES</div>
<h2>INTELLIGENCE MODULES</h2>
<div class="grid">
<div class="card"><div class="tag">01 / CHAIN ANALYSIS</div><h3>Transaction tracing</h3><p>Explore publicly visible blockchain transactions and transfer paths.</p></div>
<div class="card"><div class="tag">02 / WALLET INTEL</div><h3>Wallet lookup</h3><p>Review public wallet activity and on-chain balances where data is available.</p></div>
<div class="card"><div class="tag">03 / OPEN SOURCES</div><h3>Public-source research</h3><p>Organize lawful, publicly accessible information. No private-account intrusion or covert location tracking.</p></div>
</div>
</section>

<section id="packages">
<div class="eyebrow">ACCESS CREDENTIALS</div>
<h2>CHOOSE YOUR ACCESS</h2>
<div id="packagesGrid" class="grid"><div class="card">Loading packages…</div></div>
<p>Payment network: USDT TRC20. Send the exact package amount to the receiving wallet displayed at checkout. Access is issued only after payment verification.</p>
</section>

<section id="access">
<div class="eyebrow">IDENTITY GATEWAY</div>
<h2>ACCOUNT ACCESS</h2>
<div class="grid">
<div class="card">
<h3>Sign in</h3>
<label>Email</label><input id="loginEmail" type="email" autocomplete="email">
<label>Password</label><input id="loginPassword" type="password" autocomplete="current-password">
<button class="btn" id="loginBtn">SIGN IN</button>
</div>
<div class="card">
<h3>Create account</h3>
<label>Email</label><input id="signupEmail" type="email" autocomplete="email">
<label>Password (minimum 8 characters)</label><input id="signupPassword" type="password" autocomplete="new-password">
<button class="btn alt" id="signupBtn">CREATE ACCOUNT</button>
</div>
</div>
<div id="notice" class="hidden"></div>
</section>

<section id="terminal" class="hidden">
<div class="eyebrow">AUTHENTICATED SESSION</div>
<h2>INTELLIGENCE TERMINAL</h2>
<div class="card">
<div id="sessionInfo">Session active.</div>
<h3>Activate access code</h3>
<input id="activationCode" placeholder="ENTER YOUR ONE-TIME ACCESS CODE">
<button class="btn" id="activateBtn">ACTIVATE CODE</button>
<h3>My access</h3>
<div id="myAccess">Loading…</div>
<div class="actions">
<button class="btn alt" id="refreshBtn">REFRESH</button>
<button class="btn alt" id="logoutBtn">SIGN OUT</button>
</div>
</div>

<section>
<div class="eyebrow">PAYMENT CONTROL</div>
<h2>MY PURCHASES</h2>
<p>After sending your USDT TRC20 payment, submit the transaction hash below. Your purchase remains pending until an administrator verifies it.</p>
<div id="myPurchases">Loading purchases…</div>
</section>

<section id="adminPanel" class="hidden">
<div class="eyebrow">RESTRICTED ADMINISTRATION</div>
<h2>PAYMENT REVIEW DESK</h2>
<p>Review submitted transaction hashes. Verify only after confirming the payment on the blockchain.</p>
<div class="actions">
<button class="btn" id="adminRefreshBtn">REFRESH PAYMENT QUEUE</button>
</div>
<div id="adminPurchases">Loading payment queue…</div>
</section>
</section>
</main>
<footer>DARKCHAIN // RESTRICTED INTELLIGENCE NETWORK // DC-01</footer>

<script type="module">
import {createClient} from "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL="https://xqqqvlohojssfuyjbtip.supabase.co";
const SUPABASE_KEY="sb_publishable_AITF3WD9nIx_YGO9psL5_g_hwwevQ71";
const supabase=createClient(SUPABASE_URL,SUPABASE_KEY);
const API=SUPABASE_URL+"/functions/v1/darkchain-api";
let session=null;
let isAdmin=false;
const $=id=>document.getElementById(id);

function esc(v){
  return String(v??"").replace(/[&<>"']/g,c=>({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  })[c]);
}

function note(msg){
  $("notice").textContent=msg;
  $("notice").classList.remove("hidden");
  $("notice").scrollIntoView({behavior:"smooth",block:"nearest"});
}

async function api(path,method="GET",body){
  const {data:{session:s}}=await supabase.auth.getSession();
  const res=await fetch(API+"/"+path,{
    method,
    headers:{
      "Content-Type":"application/json",
      ...(s?{Authorization:"Bearer "+s.access_token}:{})
    },
    ...(body?{body:JSON.stringify(body)}:{})
  });
  const data=await res.json();
  if(!res.ok)throw new Error(data.error||"Request failed");
  return data;
}

function statusClass(s){
  if(s==="verified")return "verified";
  if(s==="rejected")return "rejected";
  return "pending";
}

async function loadPackages(){
  try{
    const d=await api("packages");
    $("packagesGrid").innerHTML=(d.packages||[]).map(p=>
      '<div class="card">'+
      '<div class="tag">'+esc(p.access_level).toUpperCase()+' ACCESS</div>'+
      '<h3>'+esc(p.name)+'</h3>'+
      '<div class="price">$'+Number(p.price_usdt).toLocaleString()+
      ' <small style="font-size:12px">USDT</small></div>'+
      '<p>Duration: '+(p.duration_seconds===3600?'1 hour':
      p.duration_seconds===86400?'24 hours':'30 days')+'</p>'+
      '<button class="btn alt" data-buy="'+esc(p.id)+'">SELECT PACKAGE</button>'+
      '</div>'
    ).join("")||'<div class="card">No packages are currently available.</div>';

    document.querySelectorAll("[data-buy]").forEach(b=>
      b.onclick=async()=>{
        if(!session){
          location.hash="access";
          note("Sign in or create an account before purchasing.");
          return;
        }
        try{
          const p=await api("create-purchase","POST",{package_id:b.dataset.buy});
          const address=p.payment?.receiving_address||"Payment wallet is not configured.";
          note("PURCHASE CREATED\n\nAmount: "+p.purchase.amount_usdt+
            " USDT\nNetwork: TRON (TRC20)\nReceiving wallet:\n"+address+
            "\n\nSend the exact amount, then submit your transaction hash under MY PURCHASES. Your access code will be issued after administrator verification.");
          await loadMyPurchases();
          location.hash="terminal";
        }catch(e){note(e.message)}
      }
    );
  }catch(e){$("packagesGrid").textContent=e.message}
}

async function loadMyPurchases(){
  try{
    const d=await api("my-purchases");
    const items=d.purchases||[];
    $("myPurchases").innerHTML=items.length?items.map(p=>
      '<div class="card">'+
      '<div class="tag">'+esc(p.packages?.name||"DARKCHAIN PACKAGE")+'</div>'+
      '<h3>'+Number(p.amount_usdt).toLocaleString()+' USDT</h3>'+
      '<p>Purchase: '+esc(p.id)+'<br>Created: '+new Date(p.created_at).toLocaleString()+
      '<br>Status: <span class="status '+statusClass(p.payment_status)+'">'+esc(p.payment_status).toUpperCase()+'</span>'+
      '<br>Transaction: '+esc(p.payment_txid||"Not submitted")+'</p>'+
      (p.payment_status==="pending"&&!p.payment_txid?
        '<label>TRON transaction hash (64 hexadecimal characters)</label>'+
        '<input id="txid-'+esc(p.id)+'" placeholder="Paste transaction hash">'+
        '<button class="btn" data-submit-tx="'+esc(p.id)+'">SUBMIT TRANSACTION ID</button>'
        :'<p class="small">'+(p.payment_status==="pending"?"Awaiting administrator verification.":p.payment_status==="verified"?"Payment verified. Check your activation code if it has not yet been redeemed.":"Payment rejected. Contact support if you believe this is an error.")+'</p>')+
      '</div>'
    ).join(""):'<div class="card">You have no purchases yet. Select an access package to begin.</div>';

    document.querySelectorAll("[data-submit-tx]").forEach(b=>
      b.onclick=async()=>{
        const id=b.dataset.submitTx;
        const txid=$("txid-"+id).value.trim();
        if(!/^[0-9a-fA-F]{64}$/.test(txid)){
          note("Enter a valid 64-character transaction hash.");
          return;
        }
        b.disabled=true;
        try{
          await api("payment-txid","POST",{purchase_id:id,txid});
          note("Transaction ID submitted. Your payment is now awaiting administrator verification.");
          await loadMyPurchases();
          if(isAdmin)await loadAdminPurchases();
        }catch(e){note(e.message);b.disabled=false}
      }
    );
  }catch(e){$("myPurchases").textContent=e.message}
}

async function loadAdminPurchases(){
  if(!isAdmin)return;
  $("adminPurchases").textContent="Loading payment queue…";
  try{
    const d=await api("admin-purchases");
    const items=d.purchases||[];
    $("adminPurchases").innerHTML=items.length?items.map(p=>
      '<div class="card">'+
      '<div class="tag">'+esc(p.payment_status).toUpperCase()+'</div>'+
      '<h3>'+Number(p.amount_usdt).toLocaleString()+' USDT</h3>'+
      '<p>Purchase ID: '+esc(p.id)+
      '<br>User ID: '+esc(p.user_id)+
      '<br>Package ID: '+esc(p.package_id)+
      '<br>Network: '+esc(p.payment_network||"TRC20")+
      '<br>Transaction hash: <br><span style="overflow-wrap:anywhere">'+esc(p.payment_txid||"Not submitted")+'</span>'+
      '<br>Submitted: '+new Date(p.created_at).toLocaleString()+
      '<br>Status: <span class="status '+statusClass(p.payment_status)+'">'+esc(p.payment_status).toUpperCase()+'</span></p>'+
      (p.payment_status==="pending"&&p.payment_txid?
        '<div class="actions">'+
        '<button class="btn" data-verify="'+esc(p.id)+'">VERIFY PAYMENT & ISSUE CODE</button>'+
        '<button class="btn danger" data-reject="'+esc(p.id)+'">REJECT PAYMENT</button>'+
        '</div>'
        :"")+
      '</div>'
    ).join(""):'<div class="card">No purchases found.</div>';

    document.querySelectorAll("[data-verify]").forEach(b=>
      b.onclick=async()=>{
        if(!confirm("Have you independently confirmed this USDT TRC20 payment on-chain?"))return;
        b.disabled=true;
        try{
          const result=await api("admin-verify-purchase","POST",{purchase_id:b.dataset.verify});
          note("PAYMENT VERIFIED\n\nONE-TIME ACCESS CODE:\n"+result.access_code+
            "\n\nCopy and securely deliver this code to the customer now. It will not be displayed again.");
          await loadAdminPurchases();
          await loadMyPurchases();
        }catch(e){note(e.message);b.disabled=false}
      }
    );

    document.querySelectorAll("[data-reject]").forEach(b=>
      b.onclick=async()=>{
        const reason=prompt("Reason for rejecting this payment:","Payment could not be verified");
        if(reason===null)return;
        b.disabled=true;
        try{
          await api("admin-reject-purchase","POST",{
            purchase_id:b.dataset.reject,
            reason
          });
          note("Purchase rejected.");
          await loadAdminPurchases();
        }catch(e){note(e.message);b.disabled=false}
      }
    );
  }catch(e){$("adminPurchases").textContent=e.message}
}

async function refresh(){
  const {data:{session:s}}=await supabase.auth.getSession();
  session=s;
  $("terminal").classList.toggle("hidden",!s);
  $("terminalNav").classList.toggle("hidden",!s);
  if(!s){
    isAdmin=false;
    $("adminPanel").classList.add("hidden");
    return;
  }

  $("sessionInfo").textContent="SIGNED IN: "+s.user.email;

  try{
    const d=await api("my-access");
    $("myAccess").innerHTML=d.access.length
      ?d.access.map(a=>
        '<div class="card"><b>'+esc(a.packages?.name||"Access")+'</b><p>Status: '+
        esc(a.effective_status)+'<br>Expires: '+
        new Date(a.expires_at).toLocaleString()+'</p></div>'
      ).join("")
      :"No active access grants.";

    const {data:admin}=await supabase.from("admin_users")
      .select("user_id").eq("user_id",s.user.id).maybeSingle();

    isAdmin=!!admin;
    $("adminPanel").classList.toggle("hidden",!isAdmin);

    await loadMyPurchases();
    if(isAdmin)await loadAdminPurchases();
  }catch(e){$("myAccess").textContent=e.message}
}

$("loginBtn").onclick=async()=>{
  const {error}=await supabase.auth.signInWithPassword({
    email:$("loginEmail").value,
    password:$("loginPassword").value
  });
  if(error)note(error.message);
  else{
    note("Signed in.");
    await refresh();
    location.hash="terminal";
  }
};

$("signupBtn").onclick=async()=>{
  const email=$("signupEmail").value.trim();
  const password=$("signupPassword").value;
  if(password.length<8){note("Password must contain at least 8 characters.");return}
  const {data,error}=await supabase.auth.signUp({email,password});
  if(error)note(error.message);
  else note(data.session?"Account created.":"Check your email to confirm your account, then sign in.");
};

$("activateBtn").onclick=async()=>{
  try{
    const d=await api("activate-code","POST",{code:$("activationCode").value.trim()});
    note("Access activated until "+new Date(d.expires_at).toLocaleString());
    $("activationCode").value="";
    await refresh();
  }catch(e){note(e.message)}
};

$("refreshBtn").onclick=refresh;
$("adminRefreshBtn").onclick=loadAdminPurchases;
$("logoutBtn").onclick=async()=>{
  await supabase.auth.signOut();
  await refresh();
  location.hash="access";
};

supabase.auth.onAuthStateChange(()=>setTimeout(refresh,0));
await loadPackages();
await refresh();
</script>
</body>
</html>`,{
  headers:{
    "Content-Type":"text/html; charset=utf-8",
    "Cache-Control":"no-store"
  }
}));
