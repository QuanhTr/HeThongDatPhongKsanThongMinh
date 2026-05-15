const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const shots = [
    ['/', '01-trang-chu.png'],
    ['/hotels', '02-danh-sach-khach-san.png'],
    ['/login', '05-dang-nhap.png'],
    ['/register', '06-dang-ky.png'],
    ['/admin', '15-admin-dashboard.png'],
  ];

  for (const [path, file] of shots) {
    try {
      await page.goto(`http://127.0.0.1:5173${path}`, { waitUntil: 'networkidle', timeout: 15000 });
    } catch (_) {
      // Keep the screenshot step even when backend API calls are unavailable.
    }
    await page.screenshot({ path: `../GVHD/anh-minh-hoa/${file}`, fullPage: true });
  }

  await browser.close();
})();
