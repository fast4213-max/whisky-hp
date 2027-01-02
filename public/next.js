// 記事末尾の「前の記事・次の記事」。記事一覧(/articles/)のカードを読んで自動で作る。
// 記事を公開したときは、記事一覧にカードを足すだけでよい。一覧は新しい順。
(function(){
  var box=document.getElementById('jz-next');
  if(!box||!window.fetch)return;
  // 確認用ページ /draft/名前 は /articles/名前 と同じ記事として扱う
  var here=location.pathname.replace(/\.html$/,'').replace(/\/$/,'').replace(/^\/draft\//,'/articles/');
  var LABEL={prev:['← 前の記事','← Previous'],next:['次の記事 →','Next →'],prevR:['前の記事','Previous'],more:['こちらもおすすめ','You may also like']};
  var items=[];

  function item(card,label,right){
    var a=document.createElement('a'),img=card.querySelector('img'),h=card.querySelector('h3');
    a.className='jz-next-item'+(right?' is-right':'');a.href=card.getAttribute('href');
    var l=document.createElement('span');l.className='jz-next-label';
    var c=document.createElement('span');c.className='jz-next-card';
    var i=document.createElement('img');i.src=img.getAttribute('src');i.alt='';i.width=800;i.height=450;i.loading='lazy';
    var t=document.createElement('span');t.className='jz-next-title';
    c.appendChild(i);c.appendChild(t);a.appendChild(l);a.appendChild(c);box.appendChild(a);
    items.push({l:l,t:t,label:LABEL[label],title:[h.textContent,h.getAttribute('data-en')||h.textContent]});
  }
  function text(){
    var e=document.documentElement.lang==='en'?1:0;
    items.forEach(function(x){x.l.textContent=x.label[e];x.t.textContent=x.title[e];});
    box.setAttribute('aria-label',e?'More articles':'ほかの記事');
  }

  fetch('/articles/').then(function(r){if(!r.ok)throw 0;return r.text();}).then(function(s){
    var cards=[].slice.call(new DOMParser().parseFromString(s,'text/html').querySelectorAll('#plist .pcard'));
    var at=cards.map(function(c){return c.getAttribute('href');}).indexOf(here);
    // 一覧にまだ無い記事(公開前)は、最新の記事として扱う
    var next=at>0?cards[at-1]:null,prev=cards[at+1]||null;
    if(next&&prev){item(prev,'prev');item(next,'next',true);}
    else if(prev){if(cards[at+2])item(cards[at+2],'more');item(prev,'prevR',true);}
    else if(next){if(cards[at-2])item(cards[at-2],'more');item(next,'next',true);}
    if(!items.length)return;
    text();box.hidden=false;
    new MutationObserver(text).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  }).catch(function(){});
})();
