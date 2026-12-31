(function(){
"use strict";
var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function go(anchor){if(window.jQuery&&jQuery.fn.pagepiling){jQuery.fn.pagepiling.moveTo(anchor);}else{location.hash=anchor;}}
document.querySelectorAll("[data-go]").forEach(function(el){el.addEventListener("click",function(e){e.preventDefault();go(el.getAttribute("data-go"));});});
/* typing */
var roles=["Systems Administrator","Identity & Access","Automation","Hybrid Cloud"],typed=document.querySelector(".typed");
if(typed){if(reduced){typed.textContent=roles[0];}else{var ri=0,ci=0,del=false;(function tick(){var word=roles[ri];typed.textContent=word.slice(0,ci);var wait=del?38:78;if(!del&&ci===word.length){wait=1500;del=true;}else if(del&&ci===0){del=false;ri=(ri+1)%roles.length;wait=350;}ci+=del?-1:1;setTimeout(tick,wait);})();}}
/* toast + copy email */
var toast=document.querySelector(".toast"),toastTimer;
function showToast(msg){if(!toast)return;toast.textContent=msg;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(function(){toast.classList.remove("show");},2600);}
document.querySelectorAll(".copy-email-btn").forEach(function(btn){btn.addEventListener("click",function(){var email="hi@albinpraveen.com";function done(){showToast("Email copied: "+email);}if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(email).then(done,function(){showToast(email);});}else{var ta=document.createElement("textarea");ta.value=email;document.body.appendChild(ta);ta.select();try{document.execCommand("copy");done();}catch(e){showToast(email);}ta.remove();}});});
/* accent picker */
var accents={"#7c06e4":["#a855f7","0deg"],"#7c3aed":["#c4b5fd","12deg"],"#2563eb":["#60a5fa","-55deg"],"#0f766e":["#2dd4bf","-115deg"],"#047857":["#34d399","-145deg"],"#b45309":["#fbbf24","115deg"],"#e11d48":["#fb7185","55deg"],"#dc2626":["#f87171","75deg"]};
function setAccent(hex){var a=accents[hex]||[hex,"0deg"];document.documentElement.style.setProperty("--accent",hex);document.documentElement.style.setProperty("--accent2",a[0]);document.documentElement.style.setProperty("--splash-hue",a[1]);try{localStorage.setItem("accent",hex);}catch(e){}document.querySelectorAll(".accent-picker button").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.accent===hex?"true":"false");});}
document.querySelectorAll(".accent-picker button").forEach(function(b){b.addEventListener("click",function(){setAccent(b.dataset.accent);});});
try{var saved=localStorage.getItem("accent");if(saved&&accents[saved])setAccent(saved);}catch(e){}
/* resume modal */
var modal=document.querySelector(".resume-modal");
function openModal(){if(modal){modal.classList.add("open");var f=modal.querySelector("iframe");if(f&&!f.src)f.src="resume.pdf";}}
function closeModal(){if(modal)modal.classList.remove("open");}
document.querySelectorAll(".resume-preview-btn").forEach(function(b){b.addEventListener("click",openModal);});
if(modal){modal.addEventListener("click",function(e){if(e.target===modal||e.target.closest("[data-close]"))closeModal();});}
/* keyboard arrows */
document.addEventListener("keydown",function(e){if(e.key==="Escape"){closeModal();return;}var tag=(e.target.tagName||"").toLowerCase();if(tag==="input"||tag==="textarea"||tag==="select"||e.target.isContentEditable)return;if(modal&&modal.classList.contains("open"))return;if(!window.jQuery||!jQuery.fn.pagepiling)return;if(e.key==="ArrowDown"||e.key==="PageDown"){e.preventDefault();jQuery.fn.pagepiling.moveSectionDown();}else if(e.key==="ArrowUp"||e.key==="PageUp"){e.preventDefault();jQuery.fn.pagepiling.moveSectionUp();}else if(e.key==="Home"){go("Home");}else if(e.key==="End"){go("Contact");}});
/* back to top visibility via hash/active section */
var backTop=document.querySelector(".back-top");
function syncBack(){var home=document.querySelector("#Home");var active=home&&(home.classList.contains("active")||!location.hash||location.hash==="#Home");if(backTop)backTop.classList.toggle("show",!active);}
setInterval(syncBack,600);window.addEventListener("hashchange",syncBack);syncBack();
if(backTop)backTop.addEventListener("click",function(){go("Home");});
/* project filter */
var blocks=document.querySelectorAll("#Projects .news-block");
function category(block){var d=block.querySelector(".date");var t=d?d.textContent.trim():"";if(/bot/i.test(t))return "Bots";if(/game/i.test(t))return "Games";if(/app|player/i.test(t))return "Apps";return "Websites";}
blocks.forEach(function(b){b.dataset.cat=category(b);});
document.querySelectorAll(".project-filter button").forEach(function(btn){btn.addEventListener("click",function(){document.querySelectorAll(".project-filter button").forEach(function(b){b.classList.remove("active");});btn.classList.add("active");var f=btn.dataset.filter;blocks.forEach(function(b){b.classList.toggle("hide-block",f!=="All"&&b.dataset.cat!==f);});});});
})();
