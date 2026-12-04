(function(){var r=document.documentElement,t;try{t=localStorage.getItem('theme')}catch(x){}
r.dataset.theme=t||'light';
addEventListener('DOMContentLoaded',function(){
document.getElementById('theme').onclick=function(){var n=r.dataset.theme==='dark'?'light':'dark';r.dataset.theme=n;try{localStorage.setItem('theme',n)}catch(x){}};
var b=document.getElementById('all');if(!b)return;var s=document.getElementById('sel'),f=document.getElementById('full'),a=b.textContent;f.hidden=true;s.hidden=false;b.hidden=false;
b.onclick=function(){var o=f.hidden;f.hidden=!o;s.hidden=o;b.textContent=o?b.dataset.less:a}})})();