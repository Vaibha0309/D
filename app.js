const $=s=>document.querySelector(s),T=(k)=>P.ui[k][L];
let L=0,tab="all";try{L=localStorage.getItem("lang")==="en"?1:0}catch(e){}
if(/lang=en/.test(location.search))L=1;
const dg=s=>L?String(s):String(s).replace(/\d/g,d=>"०१२३४५६७८९"[d]);
const age=()=>{const b=new Date(P.dob),n=new Date();let a=n.getFullYear()-b.getFullYear();if(n<new Date(n.getFullYear(),b.getMonth(),b.getDate()))a--;return a};
const ph=p=>P.showPhones&&p?`<a class="tel" href="tel:+91${p}">☎ ${p}</a>`:"";
const ini=n=>n[L].replace(/^(श्री|सौ|Shri|Mr|Mrs)\.?\s*/,"")[0];
function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("on");setTimeout(()=>t.classList.remove("on"),1800)}
function render(){
document.documentElement.lang=L?"en":"mr";document.title=L?"Anushka Dahatonde | Wedding Profile":"अनुष्का दहातोंडे | Wedding Profile";
document.querySelectorAll("[data-t]").forEach(e=>e.textContent=T(e.dataset.t));
document.querySelectorAll(".lang button").forEach(b=>b.classList.toggle("on",+b.dataset.l===L));
$("#brand").innerHTML=`${L?"ANUSHKA DAHATONDE":"अनुष्का दहातोंडे"}`;
const a=dg(age()),w=`tel:+91${P.phone}`;
["#callTop","#callB","#callM"].forEach(s=>{$(s).href=w;$(s).textContent="☎ "+T("call")});
const msg=encodeURIComponent(L?"Namaste, I saw Anushka's wedding profile.":"नमस्कार, मी अनुष्काचा परिचय पत्र पाहिला.");
["#waB","#waM"].forEach(s=>$(s).href=`https://wa.me/91${P.phone}?text=${msg}`);
$("#ribbon").innerHTML=[[T("age"),`${a} ${T("yrs")}`],[T("ht"),P.details[4][1][L]],[T("edu"),"D. Pharmacy"],[T("rashi"),P.kundali[0][1][L]],[T("blood"),P.details[5][1][L]]].map(([k,v])=>`<li><span>${k}</span><b>${v}</b></li>`).join("");
$("#birth").innerHTML=`<span>${T("born")}</span><strong>${P.birth[0][L]}</strong><em>${P.birth[1][L]}</em><p>${P.birth[2][L]}</p>`;
$("#details").innerHTML=P.details.map(([k,v])=>`<div><span>${k[L]}</span><b>${v[L]}</b></div>`).join("");
const ic=["♍\uFE0E","✦","ॐ","☸\uFE0E","❀","✿"];
$("#kh").innerHTML=`<span>${T("jp")}</span><strong>${P.details[8][1][L]}</strong><p>${P.birth[0][L]} · ${P.birth[1][L]} · ${P.birth[2][L]}</p>`;
$("#kgrid").innerHTML=P.kundali.map(([k,v],i)=>`<div><i>${ic[i]}</i><span>${k[L]}</span><b>${v[L]}</b></div>`).join("");
$("#copyK").textContent=T("copy");
$("#parents").innerHTML=P.parents.map(p=>`<article class="pc"><i>${ini(p.n)}</i><span>${p.r[L]}</span><strong>${p.n[L]}</strong>${ph(p.p)}</article>`).join("");
$("#sibs").innerHTML=P.sibs.map(s=>`<article class="sc"><i>${ini(s.n)}</i><strong>${s.n[L]}</strong>${s.t?`<em>${s.t}</em>`:""}</article>`).join("");
$("#tabs").innerHTML=[["all","all"],["pat","pat"],["mat","mat"],["oth","oth"]].map(([k,t])=>`<button role="tab" aria-selected="${k===tab}" data-k="${k}">${T(t)}</button>`).join("");
$("#rel").innerHTML=P.rel.filter(r=>tab==="all"||r.s===tab).map(r=>`<article class="rc"><i>${ini(r.n)}</i><div><span>${r.r[L]}</span><strong>${r.n[L]}</strong></div>${ph(r.p)}</article>`).join("");
$("#chips").innerHTML=P.surnames.map(s=>`<span>${s[L]}</span>`).join("");
$("#snIn").placeholder=T("snPh");$("#gal").innerHTML=P.photos.map((s,i)=>`<button class="g g${i}" data-i="${i}"><img src="${s}" alt="Anushka ${i+1}" loading="lazy"></button>`).join("");
$("#who").textContent=P.parents[0].n[L]+(P.showPhones?` · ${P.phone}`:"");
$("#addr").textContent=P.address[L];$("#mapB").href="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(P.address[1]);
snCheck()}
function snCheck(){const q=$("#snIn").value.trim().toLowerCase(),o=$("#snOut");
document.querySelectorAll("#chips span").forEach((c,i)=>c.classList.toggle("hit",!!q&&P.surnames[i].some(x=>x.toLowerCase().includes(q))));
if(!q){o.textContent="";return}
const hit=P.surnames.some(s=>s.some(x=>x.toLowerCase().includes(q)));
o.className=hit?"ok":"no";o.textContent=`${$("#snIn").value.trim()} ${T(hit?"snYes":"snNo")}`}
document.addEventListener("click",e=>{
const l=e.target.closest(".lang button");if(l){L=+l.dataset.l;try{localStorage.setItem("lang",L?"en":"mr")}catch(x){}render()}
const t=e.target.closest("#tabs button");if(t){tab=t.dataset.k;render()}});
$("#snIn").addEventListener("input",snCheck);
$("#copyK").onclick=()=>{const s=P.kundali.map(([k,v])=>`${k[L]}: ${v[L]}`).join("\n")+`\n${P.birth[0][L]}, ${P.birth[1][L]}, ${P.birth[2][L]}`;navigator.clipboard?.writeText(s).then(()=>toast(T("copied")))};
$("#shB").onclick=async()=>{const d={title:document.title,url:location.href.split("?")[0]};try{if(navigator.share)await navigator.share(d);else{await navigator.clipboard.writeText(d.url);toast(T("linkCopied"))}}catch(e){}};
$("#vcB").onclick=()=>{const v=`BEGIN:VCARD\nVERSION:3.0\nFN:Satish Dahatonde (Anushka's family)\nTEL;TYPE=CELL:+91${P.phone}\nEND:VCARD`,a=document.createElement("a");a.href=URL.createObjectURL(new Blob([v],{type:"text/vcard"}));a.download="dahatonde-family.vcf";a.click()};
let gi=0;const lb=$("#lb"),show=n=>{gi=(n+P.photos.length)%P.photos.length;lb.querySelector("img").src=P.photos[gi]};
$("#gal").addEventListener("click",e=>{const b=e.target.closest(".g");if(b){show(+b.dataset.i);lb.showModal()}});
lb.addEventListener("click",e=>{if(e.target===lb||e.target.closest(".x"))lb.close();else if(e.target.closest(".pv"))show(gi-1);else if(e.target.closest(".nx"))show(gi+1)});
addEventListener("keydown",e=>{if(!lb.open)return;if(e.key==="ArrowLeft")show(gi-1);if(e.key==="ArrowRight")show(gi+1)});
addEventListener("scroll",()=>{const h=document.documentElement;$(".bar").style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+"%";$("#mbar").classList.toggle("on",h.scrollTop>500)},{passive:true});
render();
