# Huong dan chay demo va kiem thu nhanh

## 1. Yeu cau moi truong

- Node.js >= 20
- npm
- PostgreSQL >= 14 hoac database cloud nhu Neon/Supabase
- Tuy chon: SMTP, Cloudinary, Gemini API key

## 2. Chay Backend

```bash
cd be
npm install
```

Tao file `.env` trong `be/`:

```env
DATABASE_URL=postgresql://user:pass@host:5432/dbname?sslmode=require
JWT_SECRET=datn-secret-change-me
PORT=3000
SMTP_HOST=
SMTP_PORT=587
SMTP_USER=
SMTP_PASS=
SMTP_FROM="Smart Hotel <noreply@smarthotel.dev>"
GEMINI_API_KEY=
GEMINI_MODEL=gemini-2.5-flash-lite
```

Chay server:

```bash
npm start
```

Kiem tra:

```bash
curl http://localhost:3000/health
```

Ket qua mong doi:

```json
{"status":"ok"}
```

## 3. Chay Frontend

```bash
cd fe
npm install
npm run dev
```

Mo trinh duyet tai:

```text
http://localhost:5173
```

Trong dev, frontend goi backend qua proxy `/api` trong `vite.config.js`.

## 4. Luong demo goi y khi bao ve

1. Mo trang chu, tim khach san theo thanh pho/ngay/so khach.
2. Xem danh sach khach san, loc/sap xep.
3. Mo chi tiet khach san, xem anh, phong, danh gia.
4. Dang ky/dang nhap tai khoan khach hang.
5. Dat phong theo wizard, xac nhan thong tin.
6. Thanh toan gia lap hoac chon tra tai khach san.
7. Xem `Dat phong cua toi`, huy dat phong neu hop le.
8. Tao danh gia sau khi booking hoan tat.
9. Mo chuong trinh admin de quan ly hotel, room, booking, user, city, payment, review.
10. Demo AI chat va AI recommendations neu co du lieu/API key.

## 5. Loi thuong gap

| Loi | Nguyen nhan | Cach xu ly |
| --- | --- | --- |
| Backend bao loi DB | Sai `DATABASE_URL` hoac thieu schema | Kiem tra connection string, tao schema/bang dung SQL trong model |
| Frontend `Failed to fetch` | Backend chua chay | Chay `npm start` trong `be/` |
| Loi CORS | FE goi sai URL | De `VITE_API_URL` rong trong `.env.development` va goi `/api` |
| 401 | Token sai/het han | Dang xuat, dang nhap lai |
| AI khong tra loi | Thieu Gemini API key | Bo sung key hoac trinh bay fallback/rule-based |

## 6. Lenh kiem tra truoc khi nop

```bash
cd fe
npm run build
npm run lint
```

```bash
cd be
node src/server.js
```

Neu chua co database test, can ghi ro trong bao cao: source code co ket noi DB qua PostgreSQL, nhung viec build/test full flow phu thuoc schema va seed data.