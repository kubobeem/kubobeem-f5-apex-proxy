// kubobeem.f5.si/* -> www.kubobeem.f5.si/* の中継。apex でもプロフィールを直接表示する。
// Cloudflare の JS Detections が HTML へ差し込む challenge-platform スクリプト
// (__CF$cv$params / jsd/main.js) を除去する。配信するページ自体に <script> は
// 一切ないので、HTML から script 要素を全部落として返す。設定側で切るのが筋
// (bot_management enable_js=false) だが、今の API トークンにはその権限がない。
export default {
  async fetch(request) {
    const url = new URL(request.url);
    const originUrl = new URL(url.pathname + url.search, "https://www.kubobeem.f5.si");
    const res = await fetch(new Request(originUrl.toString(), request));
    const type = res.headers.get("content-type") || "";
    if (!type.includes("text/html")) return res;
    let text = await res.text();
    text = text.replace(/<script[\s\S]*?<\/script>/gi, "");
    const headers = new Headers(res.headers);
    headers.delete("content-length");
    headers.delete("content-encoding");
    return new Response(text, { status: res.status, headers });
  },
};
