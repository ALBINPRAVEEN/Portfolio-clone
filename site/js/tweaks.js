(function(){
"use strict";
function go(anchor){if(window.jQuery&&jQuery.fn.pagepiling){jQuery.fn.pagepiling.moveTo(anchor);}else{location.hash=anchor;}}
document.querySelectorAll("[data-go]").forEach(function(el){el.addEventListener("click",function(e){e.preventDefault();go(el.getAttribute("data-go"));});});
/* Matching palettes: accent, accent2, soft, muted, pale, dark, text, splash hue.
   Purple values are the site's original colours exactly. */
var accents={
"#7c06e4":["#a855f7","#bdb7ce","#63597e","#f0eff6","#221c33","#443866","0deg"],
"#7c3aed":["#a78bfa","#c9bce8","#6d5a8f","#f3f0fc","#211a33","#43306b","12deg"],
"#2563eb":["#60a5fa","#a8c0e8","#546a8a","#eef3fc","#16233a","#2c456e","-55deg"],
"#0f766e":["#2dd4bf","#9fd3cc","#4f7370","#ecf7f5","#122b29","#26504b","-115deg"],
"#047857":["#34d399","#a3d9c2","#4f7a66","#edf7f1","#122e22","#26543f","-145deg"],
"#b45309":["#fbbf24","#e3c99f","#8a6d4f","#faf3e8","#332211","#6b4a26","115deg"],
"#e11d48":["#fb7185","#f3b3c2","#8f5a68","#fdf0f3","#33151e","#6e2c3d","55deg"],
"#dc2626":["#f87171","#f0b4b4","#8a5a5a","#fdf0f0","#331414","#6e2c2c","75deg"]
};
function setAccent(hex){
  var a=accents[hex]; if(!a)return;
  var s=document.documentElement.style;
  s.setProperty("--accent",hex); s.setProperty("--accent2",a[0]);
  s.setProperty("--accent-soft",a[1]); s.setProperty("--accent-muted",a[2]);
  s.setProperty("--accent-pale",a[3]); s.setProperty("--accent-dark",a[4]);
  s.setProperty("--accent-text",a[5]); s.setProperty("--splash-hue",a[6]);
  try{localStorage.setItem("accent",hex);}catch(e){}
  document.querySelectorAll(".accent-picker button").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.accent===hex?"true":"false");});
}
document.querySelectorAll(".accent-picker button").forEach(function(b){b.addEventListener("click",function(){document.body.classList.add("accent-anim");setAccent(b.dataset.accent);setTimeout(function(){document.body.classList.remove("accent-anim");},550);});});
try{var saved=localStorage.getItem("accent");if(saved&&accents[saved])setAccent(saved);}catch(e){}
/* keyboard section navigation */
document.addEventListener("keydown",function(e){
  var tag=(e.target.tagName||"").toLowerCase();
  if(tag==="input"||tag==="textarea"||tag==="select"||e.target.isContentEditable)return;
  if(!window.jQuery||!jQuery.fn.pagepiling)return;
  if(e.key==="ArrowDown"||e.key==="PageDown"){e.preventDefault();jQuery.fn.pagepiling.moveSectionDown();}
  else if(e.key==="ArrowUp"||e.key==="PageUp"){e.preventDefault();jQuery.fn.pagepiling.moveSectionUp();}
  else if(e.key==="Home"){go("Home");}else if(e.key==="End"){go("Contact");}
});
/* project filter */
var blocks=document.querySelectorAll("#Projects .news-block");
function category(block){var d=block.querySelector(".date");var t=d?d.textContent.trim():"";if(/bot/i.test(t))return "Bots";if(/game/i.test(t))return "Games";if(/app|player/i.test(t))return "Apps";return "Websites";}
blocks.forEach(function(b){b.dataset.cat=category(b);});
document.querySelectorAll(".project-filter button").forEach(function(btn){btn.addEventListener("click",function(){document.querySelectorAll(".project-filter button").forEach(function(b){b.classList.remove("active");});btn.classList.add("active");var f=btn.dataset.filter;blocks.forEach(function(b){b.classList.toggle("hide-block",f!=="All"&&b.dataset.cat!==f);});});});
})();
