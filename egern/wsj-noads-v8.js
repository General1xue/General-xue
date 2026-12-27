// WSJ 去广告占位 v3: strip ad containers from article HTML server-side,
// plus an in-page sweeper in case React hydration re-creates them.
// JSON responses: strip ad items/fields (same as v2, homepage already works).
var body = $response.body;

function stripAdDivs(html) {
  var marker = 'class="uds-ad-container';
  var out = html;
  var guard = 0;
  while (guard++ < 50) {
    var idx = out.indexOf(marker);
    if (idx < 0) break;
    var start = out.lastIndexOf('<div', idx);
    if (start < 0) break;
    var depth = 0, i = start, end = -1;
    while (i < out.length) {
      var open = out.indexOf('<div', i);
      var close = out.indexOf('</div>', i);
      if (close < 0) break;
      if (open >= 0 && open < close) { depth++; i = open + 4; }
      else {
        depth--;
        i = close + 6;
        if (depth === 0) { end = i; break; }
      }
    }
    if (end < 0) break;
    out = out.slice(0, start) + out.slice(end);
  }
  return out;
}

if (body.indexOf('<html') >= 0 || body.indexOf('<!DOCTYPE') >= 0) {
  body = stripAdDivs(body);
  body = body.replace(/<script id="__NEXT_DATA__" type="application\/json">([\s\S]*?)<\/script>/, function(m, json) {
    try {
      var d = JSON.parse(json);
      var p = d.props && d.props.pageProps;
      if (p) { p.adsAllowed = false; p.shouldDisableAds = true; p.bodyAdsCount = {mobile:0, tablet:0}; p.articleBodyAdsPosition = []; p.adsConfig = {}; p.adKeyValues = {}; }
      return '<script id="__NEXT_DATA__" type="application/json">' + JSON.stringify(d).replace(/</g,'\\u003c') + '<' + '/script>';
    } catch(e) { return m; }
  });

  body = body.replace(/"adsAllowed":true/g, '"adsAllowed":false');
  body = body.replace(/"shouldDisableAds":false/g, '"shouldDisableAds":true');
  body = body.replace(/"bodyAdsCount":\{"mobile":\d+,"tablet":\d+\}/g, '"bodyAdsCount":{"mobile":0,"tablet":0}');
  var css = '<style>.uds-ad-container,.uds-ad-stack,[data-testid="ad-container"],[data-testid="ad-block"],[data-testid="ad-container-label"],.body-ad-label,[class*="AdContainer"],[class*="ad-container"],[data-testid="ad-container"]{display:none!important;height:0!important;min-height:0!important;margin:0!important;padding:0!important}</style>';
  var sweeper = '<script>(function(){function sweep(){var els=document.querySelectorAll(\'.uds-ad-container,[data-testid="ad-container"]\');for(var i=0;i<els.length;i++){els[i].remove();}}sweep();var n=0;var t=setInterval(function(){sweep();if(++n>60)clearInterval(t);},500);try{new MutationObserver(sweep).observe(document.documentElement,{childList:true,subtree:true});}catch(e){}})();</' + 'script>';
  if (body.indexOf('</head>') >= 0) body = body.replace('</head>', css + '</head>');
  if (body.indexOf('</body>') >= 0) body = body.replace('</body>', sweeper + '</body>');
  else body = body + sweeper;
  $done({ body: body });
} else try {
  var obj = JSON.parse(body);
  var changed = false;
  function isAdItem(v) {
    if (!v || typeof v !== 'object') return false;
    var t = String(v.type || v.kind || v.contentType || v.componentType || v.itemType || '').toLowerCase();
    if (t === 'ad' || t === 'advertisement' || t.indexOf('advert') >= 0 || t.indexOf('sponsored') >= 0) return true;
    if (v.adUnit || v.adSlot || v.advertisement) return true;
    var nm = String(v.name || '').toLowerCase();
    if (nm.indexOf('ad_') === 0 || nm === 'adplacement' || nm === 'adzone') return true;
    return false;
  }
  function walk(v) {
    if (Array.isArray(v)) {
      var out = [];
      for (var i = 0; i < v.length; i++) {
        if (isAdItem(v[i])) { changed = true; continue; }
        out.push(walk(v[i]));
      }
      return out;
    }
    if (v && typeof v === 'object') {
      var o = {};
      for (var k in v) {
        var lk = k.toLowerCase();
        if (lk === 'ad' || lk === 'ads' || lk === 'advertisement' || lk === 'adunit' || lk === 'adslot' || lk === 'adconfig') { changed = true; continue; }
        o[k] = walk(v[k]);
      }
      return o;
    }
    return v;
  }
  var cleaned = walk(obj);
  if (changed) body = JSON.stringify(cleaned);
  $done({ body: body });
} catch (e) {
  $done({ body: body });
}
