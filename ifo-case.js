(function(){
  function check(){
    var txt=[].slice.call(document.querySelectorAll('.case-head *, main h2, main p, main li, main figure, main dl, main button'));
    var rs=txt.map(function(e){return e.getBoundingClientRect()}).filter(function(r){return r.width&&r.height});
    [].forEach.call(document.querySelectorAll('.ifo-fl'),function(f){
      f.classList.remove('clash');var a=f.getBoundingClientRect(),sx=scrollX,sy=scrollY;
      var hit=rs.some(function(r){return !(r.right<a.left-12||r.left>a.right+12||r.bottom<a.top-12||r.top>a.bottom+12)});
      if(hit)f.classList.add('clash');
    });
  }
  var t;function soon(){clearTimeout(t);t=setTimeout(check,120)}
  addEventListener('load',function(){setTimeout(check,400)});addEventListener('resize',soon);addEventListener('scroll',soon,{passive:true});
})();
