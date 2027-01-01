let body = $response.body;
if (body && body.indexOf('<html') !== -1) {
  const css = '<style>.big_ad,.top_banner_ad,.ad-wrapper,.ad-container,.ad-slug-container,[id^="dfp-ad"],[class*="ad-wrapper"],[data-testid="StandardAd"],div:has(>[data-testid="StandardAd"]),[data-testid="FeedItem"][id^="ad-"]{display:none !important;height:0 !important;min-height:0 !important;margin:0 !important;padding:0 !important;}</style>';
  if (body.indexOf('</head>') !== -1) body = body.replace('</head>', css + '</head>');
  else body = css + body;
}
$done({ body });
