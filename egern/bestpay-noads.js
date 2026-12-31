// 翼支付去广告：开屏/联盟广告接口 unionOpenAds 返回空结果
let body = $response.body;
try {
  let obj = JSON.parse(body);
  if (obj && typeof obj === 'object' && 'result' in obj) {
    obj.result = null;
    body = JSON.stringify(obj);
  }
} catch (e) {}
$done({ body });
