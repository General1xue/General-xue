// 端传媒去弹窗/横幅: inject CSS+JS into theinitium.com HTML
var body = $response.body;
if (body) {
  body = body.replace(/<script[^>]*ghost\/portal[^>]*><\/script>/g, '');
  body = body.replace(/<script[^>]*portal\.min\.js[^>]*><\/script>/g, '');
  body = body.replace(/<script[^>]*outpost[^>]*><\/script>/gi, '');
}
if (body && body.indexOf('</head>') >= 0 && body.indexOf('initium-noads') < 0) {
  var inject = '<style id="initium-noads-style">'
    + '#ghost-portal-root,[data-portal],iframe[title="portal-popup"],[class*="portal"],[class*="popup"],[id*="portal"],[id*="popup"],[class*="bottom-sheet"],[class*="bottomSheet"],[class*="promo"],[class*="subscribe"],[class*="signup"],[class*="register-cta"],[class*="cta-banner"],.outpost-cta,[class*="outpost-"],[class*="annual"],[class*="countdown"],[class*="survey"],[class*="year-review"],[class*="yearReview"],a[href*="outpost"],[id*="outpost"]{display:none!important;visibility:hidden!important;opacity:0!important;}'
    + '</style>'
    + '<script id="initium-noads">'
    + '(function(){var KW=["\\u5012\\u6570\\u65e5\\u5fd7","\\u5012\\u6578\\u65e5\\u8a8c","\\u5e74\\u5ea6\\u7528\\u6237\\u8c03\\u7814","\\u770b\\u8c03\\u7814\\u7ed3\\u679c","\\u6bcf\\u5468 3 \\u7f8e\\u5143","\\u6bcf\\u9031 3 \\u7f8e\\u5143","\\u7acb\\u5373\\u8ba2\\u9605","\\u7acb\\u5373\\u8a02\\u95b1","\\u5b88\\u62a4\\u4f1a\\u5458","\\u5b88\\u8b77\\u6703\\u54e1","\\u7acb\\u5373\\u53c2\\u52a0","\\u7acb\\u5373\\u53c3\\u52a0","\\u7acb\\u5373\\u52a0\\u5165","\\u7acb\\u5373\\u514d\\u8d39\\u6ce8\\u518c","\\u7acb\\u5373\\u514d\\u8d39\\u8a3b\\u518a","\\u6ce8\\u518c\\u4f1a\\u5458","\\u8a3b\\u518a\\u6703\\u54e1","\\u5e74\\u5ea6\\u56de\\u987e","\\u5e74\\u5ea6\\u56de\\u9867","\\u67e5\\u770b\\u6211\\u76842026","\\u67e5\\u770b\\u6211\\u7684 2026","\\u5e74\\u5ea6\\u7528\\u6237\\u8c03\\u7814\\u7ed3\\u679c","\\u5e74\\u5ea6\\u7528\\u6236\\u8abf\\u7814","\\u6253\\u5f00\\u5012\\u6570\\u65e5\\u5fd7","\\u6253\\u958b\\u5012\\u6578\\u65e5\\u8a8c"];'
    + 'function hasKW(t){if(!t)return false;for(var i=0;i<KW.length;i++){if(t.indexOf(KW[i])>=0)return true;}return false;}'
    + 'function hide(el){if(el&&el.style)el.style.setProperty("display","none","important");}'
    + 'function sweep(){'
    + 'var portals=document.querySelectorAll("#ghost-portal-root");'
    + 'for(var pi=0;pi<portals.length;pi++){if(portals[pi].remove)portals[pi].remove();else hide(portals[pi]);}'
    + 'if(document.body){document.body.style.setProperty("overflow","auto","important");document.body.style.setProperty("position","static","important");}'
    + 'if(document.documentElement){document.documentElement.style.setProperty("overflow","auto","important");}'
    + 'var all=document.querySelectorAll("div,section,aside,a");'
    + 'for(var i=0;i<all.length;i++){var el=all[i];var txt=el.innerText||"";'
    + 'if(txt.length>600||!hasKW(txt))continue;'
    + 'var cs=getComputedStyle(el);'
    + 'if(cs.position==="fixed"||cs.position==="absolute"||cs.position==="sticky"){hide(el);continue;}'
    + 'if(el.tagName==="A"){var p=el;for(var j=0;j<4&&p.parentElement;j++){p=p.parentElement;var r=p.getBoundingClientRect();if(r.height>80&&r.height<window.innerHeight*0.9){hide(p);break;}}hide(el);}}'
    + 'var links=document.querySelectorAll("a");'
    + 'for(var k=0;k<links.length;k++){var a=links[k];var href=(a.getAttribute("href")||"").toLowerCase();var img=a.querySelector("img");'
    + 'var src=img?((img.getAttribute("src")||"")+" "+(img.getAttribute("alt")||"")).toLowerCase():"";'
    + 'var hit=href.indexOf("christmas")>=0||href.indexOf("countdown")>=0||href.indexOf("subscribe")>=0||href.indexOf("portal")>=0||href.indexOf("membership")>=0||href.indexOf("/plans")>=0||href.indexOf("#/portal")>=0||src.indexOf("christmas")>=0||src.indexOf("countdown")>=0||hasKW(a.innerText||"");'
    + 'if(hit&&img){var q=a;for(var m=0;m<4&&q.parentElement;m++){q=q.parentElement;var rr=q.getBoundingClientRect();if(rr.height>80&&rr.height<window.innerHeight*0.9){hide(q);break;}}hide(a);}}'
    + '}'
    + 'var n=0;var iv=setInterval(function(){sweep();if(++n>200)clearInterval(iv);},50);if(window.requestAnimationFrame){var t0=Date.now();var raf=function(){sweep();if(Date.now()-t0<5000)requestAnimationFrame(raf);};requestAnimationFrame(raf);}'
    + 'if(window.MutationObserver){new MutationObserver(function(){sweep();}).observe(document.documentElement,{childList:true,subtree:true});}'
    + 'document.addEventListener("DOMContentLoaded",sweep);'
    + '})();'
    + '</script>';
  body = body.replace('</head>', inject + '</head>');
}
$done({ body: body });
