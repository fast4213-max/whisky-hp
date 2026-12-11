// 共通スクリプト:言語切り替え(日/韓/英)と年齢確認ゲート。全ページで読み込む
(function(){
  var els=document.querySelectorAll('[data-ko]');
  els.forEach(function(e){e.setAttribute('data-ja',e.innerHTML);});
  var root=document.documentElement;
  var descEl=document.querySelector('meta[name="description"]');
  var meta={
    ja:{title:document.title,desc:descEl?descEl.content:''},
    ko:{title:root.getAttribute('data-title-ko')||document.title,desc:root.getAttribute('data-desc-ko')||''},
    en:{title:root.getAttribute('data-title-en')||document.title,desc:root.getAttribute('data-desc-en')||''}
  };
  function setLang(l){
    els.forEach(function(e){e.innerHTML=e.getAttribute(l==='ko'?'data-ko':l==='en'?'data-en':'data-ja');});
    root.lang=l;
    document.querySelectorAll('img[data-ko-alt]').forEach(function(i){
      if(!i.hasAttribute('data-ja-alt'))i.setAttribute('data-ja-alt',i.alt);
      i.alt=i.getAttribute(l==='ko'?'data-ko-alt':l==='en'?'data-en-alt':'data-ja-alt');
    });
    document.title=meta[l].title;
    if(descEl)descEl.content=meta[l].desc;
    document.querySelectorAll('.lang button').forEach(function(b){b.classList.toggle('on',b.getAttribute('data-lang')===l);});
    try{localStorage.setItem('lang',l);}catch(x){}
  }
  document.querySelectorAll('.lang button').forEach(function(b){
    b.addEventListener('click',function(){setLang(b.getAttribute('data-lang'));});
  });
  var saved=null;try{saved=localStorage.getItem('lang');}catch(x){}
  if(saved==='ko'||saved==='en')setLang(saved);

  // スマホ用メニュー(ハンバーガー)
  var mb=document.querySelector('.menu-btn');
  if(mb){
    mb.addEventListener('click',function(){
      var o=document.body.classList.toggle('menu-open');
      mb.setAttribute('aria-expanded',o?'true':'false');
    });
    document.querySelectorAll('header.site nav a').forEach(function(l){
      l.addEventListener('click',function(){document.body.classList.remove('menu-open');mb.setAttribute('aria-expanded','false');});
    });
  }

  // 年齢確認ゲート(自己申告。「はい」でそのブラウザに記憶)
  var gate=document.getElementById('age-gate');
  var ok=false;try{ok=localStorage.getItem('ageOk')==='1';}catch(x){}
  if(gate&&!ok){gate.hidden=false;document.body.classList.add('gate-open');}
  var yes=document.getElementById('age-yes'),no=document.getElementById('age-no');
  if(yes)yes.addEventListener('click',function(){
    try{localStorage.setItem('ageOk','1');}catch(x){}
    gate.hidden=true;document.body.classList.remove('gate-open');
  });
  if(no)no.addEventListener('click',function(){
    document.getElementById('age-denied').hidden=false;
    yes.hidden=true;no.hidden=true;
  });
})();
