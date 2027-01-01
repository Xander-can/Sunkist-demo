(function(){
var b=document.getElementById('menu-btn');
var n=document.getElementById('site-nav');
if(b&&n){
b.addEventListener('click',function(){
var o=n.classList.toggle('open');
b.setAttribute('aria-expanded',o?'true':'false');
});
n.addEventListener('keydown',function(e){
if(e.key==='Escape'){n.classList.remove('open');b.setAttribute('aria-expanded','false');b.focus();}
});
}
var y=document.getElementById('year');
if(y){y.textContent=new Date().getFullYear();}
})();
