const GAS_URL = 'https://script.google.com/macros/s/AKfycbwBbGGbQQBFMsVBt8O64xgNJZeHPRa88G023nZ_Wop_3u9nXfcQ6YidqZWegFCa68W7/exec';

export async function onRequest(context) {
  const url = new URL(context.request.url);
  const path = url.pathname.replace(/\/+$/, '');
  if (path === '/banner.png') return context.next();

  let title = 'Hên Made - Phụ kiện thủ công Gốm & Khảm trai';
  let description = 'Phụ kiện thủ công từ Gốm & Khảm trai — Mang chút Hên dịu dàng đến mỗi ngày của bạn.';
  let image = '';
  let iframeSrc = GAS_URL;

  // 1. Trang quản trị: https://henmade.pages.dev/admin
  if (path === '/admin') {
    title = 'Hên Made - Quản trị hệ thống';
    iframeSrc = `${GAS_URL}?mode=admin`;
  }
  // 2. Trang chi tiết bài báo: https://henmade.pages.dev/news/TIN001
  else if (path.startsWith('/news/')) {
    const newsId = path.replace('/news/', '').trim();
    if (newsId) {
      iframeSrc = `${GAS_URL}?news=${encodeURIComponent(newsId)}`;
      try {
        const res = await fetch(`${GAS_URL}?api=news&id=${encodeURIComponent(newsId)}`, { redirect: 'follow' });
        const data = await res.json();
        if (data.title) title = data.title + ' | Hên Made';
        if (data.sapo) description = data.sapo;
        if (data.image) image = data.image;
      } catch (e) {}
    }
  }

  const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  const html = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
  <title>${esc(title)}</title>
  <title>${esc(title)}</title>
  <link rel="icon" type="image/png" href="https://lh3.googleusercontent.com/d/1izKH6bH0HTpVhsUBccblLQPxq-e_1oUF" />
  <meta name="description" content="${esc(description)}" />
  <meta property="og:type" content="article" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:url" content="${esc(url.href)}" />
  ${image ? `<meta property="og:image" content="${esc(image)}" />` : ''}
  <style>
    html, body { margin: 0; padding: 0; width: 100%; height: 100%; overflow: hidden; background: #FFFDF5; }
    iframe { width: 100%; height: 100%; border: none; display: block; }
  </style>
</head>
<body>
  <iframe src="${esc(iframeSrc)}" allow="clipboard-write"></iframe>
</body>
</html>`;

  return new Response(html, {
    headers: { 'content-type': 'text/html; charset=UTF-8' }
  });
}
