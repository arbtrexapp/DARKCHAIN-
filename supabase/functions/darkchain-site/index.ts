Deno.serve(async (_req: Request) => new Response(`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#050a08">
<title>DARKCHAIN — Restricted Intelligence Network</title>
<style>
:root{--bg:#050a08;--panel:#0b1711;--line:#1d3b2c;--green:#00d68a;--muted:#9bb3a5;--white:#e9fff3}
*{box-sizing:border-box}
body{margin:0;background:radial-gradient(ellipse at 75% 0%,#103323 0,transparent 40%),var(--bg);color:var(--white);font:15px Inter,system-ui,Arial}
header{display:flex;justify-content:space-between;align-items:center;padding:18px max(5vw,20px);border-bottom:1px solid var(--line);position:sticky;top:0;background:#050a08ed;backdrop-filter:blur(12px);z-index:5}
.brand{font-weight:900;letter-spacing:4px;color:var(--green)}
nav{display:flex;gap:18px;flex-wrap:wrap}
a,button{color:var(--green);text-decoration:none;cursor:pointer}
nav a{font-size:13px}
main{max-width:1100px;margin:auto;padding:45px 22px}
.eyebrow{color:var(--green);letter-spacing:3px;font-size:11px;font-weight:800}
.hero{padding:65px 0 45px;max-width:760px}
h1{font-size:clamp(42px,8vw,82px);line-height:.98;letter-spacing:-3px;margin:18px 0}
h1 span{color:var(--green)}
p{color:var(--muted);line-height:1.7}
.actions{display:flex;gap:12px;flex-wrap:wrap;margin-top:28px}
.btn{border:1px solid var(--green);padding:13px 18px;border-radius:4px;background:var(--green);color:#03130b;font-weight:800}
.btn.alt{background:transparent;color:var(--green)}
section{margin:48px 0}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px}
.card{background:linear-gradient(145deg,#0d1c14,#08110c);border:1px solid var(--line);padding:22px;border-radius:8px}
.price{font-size:32px;font-weight:850;color:var(--green);margin:12px 0}
.tag{font-size:11px;color:var(--green);letter-spacing:2px}
.hidden{display:none!important}
input{width:100%;background:#050c08;border:1px solid var(--line);padding:14px;color:white;border-radius:4px;margin:7px 0 14px}
label{color:var(--muted);font-size:12px}
button:disabled{opacity:.5}
#notice{padding:12px;border:1px solid var(--line);margin:14px 0;color:var(--green);white-space:pre-wrap}
footer{border-top:1px solid var(--line);padding:24px;text-align:center;color:#6f897b;font-size:12px}
</style>
</head>
<body>
<header>
<div class="brand">DARKCHAIN <small style="font-size:9px;color:#8da99a">/ DC-01</small></div>
<nav>
<a href="#overview">OVERVIEW</a>
<a href="#packages">PACKAGES</a>
<a href="#access">LOGIN / ACTIVATE</a>
<a href="#terminal" id="terminalNav" class="hidden">TERMINAL</a>
</nav>
</header>
<main>
<section class="hero" id="overview">
<div class="eyebrow">RESTRICTED PLATFORM ACCESS // SYSTEM ONLINE</div>
<h1>ENTER THE<br><span>DARKCHAIN</span><br>TERMINAL.</h1>
<p>A private crypto-intelligence interface for exploring public blockchain activity, wallet information and digital asset data. Access is controlled by secure, time-limited activation codes.</p>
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
<p>Payment network: USDT TRC20. Send only the exact package amount to the wallet shown during checkout. Access is issued only after on-chain payment verification.</p>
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
<div id="adminPanel" class="card hidden">
<div class="tag">ADMIN CONTROL</div>
<h3>Access administration</h3>
<p>Admin tools are restricted to the verified administrator account.</p>
<p id="adminStatus"></p>
</div>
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
const $=id=>document.getElementById(id);

function note(msg){
  $("notice").textContent=msg;
  $("notice").classList.remove("hidden");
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

async function loadPackages(){
  try{
    const d=await api("packages");
    $("packagesGrid").innerHTML=d.packages.map(p=>
      '<div class="card">'+
      '<div class="tag">'+p.access_level.toUpperCase()+' ACCESS</div>'+
      '<h3>'+p.name+'</h3>'+
      '<div class="price">$'+Number(p.price_usdt).toLocaleString()+
      ' <small style="font-size:12px">USDT</small></div>'+
      '<p>Duration: '+(p.duration_seconds===3600?'1 hour':
      p.duration_seconds===86400?'24 hours':'30 days')+'</p>'+
      '<button class="btn alt" data-buy="'+p.id+'">SELECT PACKAGE</button>'+
      '</div>'
    ).join("");

    document.querySelectorAll("[data-buy]").forEach(b=>
      b.onclick=async()=>{
        if(!session){
          location.hash="access";
          note("Sign in or create an account before purchasing.");
          return;
        }
        try{
          const p=await api("create-purchase","POST",{package_id:b.dataset.buy});
          note("Purchase request created.\nSend "+
            p.purchase.amount_usdt+
            " USDT on TRON (TRC20) to:\n"+
            p.payment.receiving_address+
            "\n\nInclude your transaction ID after sending. Access is not active until payment is verified.");
        }catch(e){note(e.message)}
      }
    );
  }catch(e){$("packagesGrid").textContent=e.message}
}

async function refresh(){
  const {data:{session:s}}=await supabase.auth.getSession();
  session=s;
  $("terminal").classList.toggle("hidden",!s);
  $("terminalNav").classList.toggle("hidden",!s);
  if(!s)return;

  $("sessionInfo").textContent="SIGNED IN: "+s.user.email;

  try{
    const d=await api("my-access");
    $("myAccess").innerHTML=d.access.length
      ?d.access.map(a=>
        '<div class="card"><b>'+a.packages.name+'</b><p>Status: '+
        a.effective_status+'<br>Expires: '+
        new Date(a.expires_at).toLocaleString()+'</p></div>'
      ).join("")
      :"No active access grants.";

    const {data:admin}=await supabase.from("admin_users")
      .select("user_id").eq("user_id",s.user.id).maybeSingle();

    $("adminPanel").classList.toggle("hidden",!admin);
    if(admin)$("adminStatus").textContent="Administrator authenticated.";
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
  const {data,error}=await supabase.auth.signUp({
    email:$("signupEmail").value,
    password:$("signupPassword").value
  });
  if(error)note(error.message);
  else note(data.session?"Account created.":"Check your email to confirm your account, then sign in.");
};

$("activateBtn").onclick=async()=>{
  try{
    const d=await api("activate-code","POST",{code:$("activationCode").value});
    note("Access activated until "+new Date(d.expires_at).toLocaleString());
    $("activationCode").value="";
    await refresh();
  }catch(e){note(e.message)}
};

$("refreshBtn").onclick=refresh;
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
