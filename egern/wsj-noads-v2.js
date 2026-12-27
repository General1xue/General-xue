// WSJ 去广告占位: strip ad items from WSJ/Dow Jones JSON responses
var body = $response.body;
if (body.indexOf('<html') >= 0 || body.indexOf('<!DOCTYPE') >= 0) {
  var css = '<style>.uds-ad-container,.uds-ad-stack,[data-testid="ad-container"],[data-testid="ad-block"],[data-testid="ad-container-label"],.body-ad-label{display:none!important;height:0!important;min-height:0!important;margin:0!important;padding:0!important}</style>';
  body = body.replace('</head>', css + '</head>');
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
} catch (e) {}
$done({ body: body });
