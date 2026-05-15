# DO AN TOT NGHIEP

## HE THONG DAT PHONG KHACH SAN THONG MINH

Sinh vien thuc hien: Tran Quang Anh  
Giang vien huong dan: ........................................  
Nganh/Chuyen nganh: Cong nghe thong tin  
Nam hoc: 2025 - 2026

> Tai lieu nay la ban huong dan bien tap bao cao DATN dua tren source code hien co. Sinh vien can bo sung thong tin truong/khoa, ma sinh vien, hinh anh demo, so lieu kiem thu va xac nhan lai ten endpoint/schema truoc khi nop ban chinh thuc.

---

## LOI CAM ON

Em xin gui loi cam on chan thanh den quy thay co trong Khoa ........................................ da trang bi cho em nen tang kien thuc ve lap trinh web, co so du lieu, phan tich thiet ke he thong va cong nghe phan mem. Em xin cam on giang vien huong dan da dinh huong, gop y va ho tro em trong qua trinh thuc hien de tai "He thong dat phong khach san thong minh". Em cung xin cam on gia dinh, ban be da dong vien va tao dieu kien de em hoan thanh do an.

Do thoi gian va kinh nghiem con han che, do an kho tranh khoi thieu sot. Em mong nhan duoc y kien dong gop cua thay co de hoan thien san pham va nang cao nang luc chuyen mon.

## LOI CAM DOAN

Em xin cam doan do an tot nghiep nay la ket qua nghien cuu, phan tich va xay dung cua ban than duoi su huong dan cua giang vien huong dan. Cac tai lieu tham khao, thu vien ma nguon mo va cong nghe su dung trong do an deu duoc ghi nhan dung muc dich hoc tap. Em chiu trach nhiem ve tinh trung thuc cua noi dung bao cao va source code nop kem.

## TOM TAT DO AN

De tai xay dung he thong dat phong khach san truc tuyen gom hai phan: website khach hang va trang quan tri. He thong cho phep nguoi dung tim kiem khach san theo thanh pho, ngay luu tru, so khach; xem chi tiet khach san, danh sach phong, danh gia; dang ky, dang nhap; dat phong, thanh toan gia lap, theo doi lich su dat phong va tao danh gia. Quan tri vien co the quan ly thanh pho, khach san, phong, nguoi dung, booking, payment va review.

Diem thong minh cua he thong duoc the hien qua chuc nang tro ly AI va goi y phong dua tren diem phu hop. Backend duoc xay dung bang Express.js va PostgreSQL, co JWT authentication, phan quyen admin, notification, email va transaction de han che over-booking. Frontend duoc xay dung bang React, Vite va TailwindCSS, tach component/hook/API ro rang, thuan tien bao tri va mo rong.

## DANH MUC HINH ANH CAN CHEN

- Hinh 1.1. Tong quan bai toan dat phong khach san: `anh-minh-hoa/01-trang-chu.png`.
- Hinh 3.1. So do use case tong quat: ve lai tu ASCII o Chuong 3.
- Hinh 3.2. So do kien truc he thong: ve lai tu ASCII o Chuong 3.
- Hinh 3.3. ERD co so du lieu: ve lai tu ASCII o Chuong 3.
- Hinh 4.1 den 4.21. Cac man hinh san pham: xem `phu-luc/CHECKLIST_ANH_CHUP.md`.
- Hinh 5.1. Ket qua build/test/chay demo: `anh-minh-hoa/26-build-frontend.png`.

---

# CHUONG 1. TONG QUAN DE TAI

## 1.1. Ly do chon de tai

Nhu cau du lich va cong tac ngay cang tang lam cho viec tim kiem, so sanh va dat phong khach san truc tuyen tro thanh mot nhu cau pho bien. Nguoi dung mong muon co mot he thong co the hien thi day du thong tin khach san, gia phong, anh minh hoa, danh gia va quy trinh dat phong nhanh chong. Ve phia don vi quan ly, can co cong cu tap trung de cap nhat du lieu khach san, phong, booking, thanh toan va phan hoi cua khach hang.

Tu thuc te do, de tai "He thong dat phong khach san thong minh" duoc lua chon nham xay dung mot ung dung web hoan chinh, co tinh ung dung cao va co the mo rong. De tai dong thoi giup sinh vien van dung kien thuc ve lap trinh frontend, backend, co so du lieu, xac thuc, phan quyen, thiet ke API, xu ly giao dich va tich hop AI.

## 1.2. Muc tieu de tai

- Xay dung website dat phong khach san truc tuyen danh cho khach hang.
- Xay dung trang quan tri cho admin de quan ly du lieu he thong.
- Dam bao luong dat phong co kiem tra tinh kha dung va han che dat trung phong.
- Tich hop chuc nang thong bao, email va danh gia sau khi su dung dich vu.
- Xay dung chuc nang AI chat va goi y phong dua tren nhu cau nguoi dung.
- Tao nen source code co cau truc ro rang, de doc, de nang cap va co the trien khai.

## 1.3. Pham vi de tai

He thong tap trung vao cac nghiep vu cot loi cua dat phong khach san: tim kiem, xem chi tiet, dat phong, quan ly booking, quan ly phong va danh gia. Chuc nang thanh toan trong pham vi do an duoc thiet ke o muc gia lap/phuc vu demo; chua ket noi cong thanh toan that nhu VNPay, Momo hay Stripe. Chuc nang AI phu thuoc cau hinh API key va du lieu hien co trong database.

## 1.4. Doi tuong su dung

- Khach vang lai: xem trang chu, tim kiem khach san, xem chi tiet va danh gia.
- Khach hang da dang nhap: dat phong, thanh toan, xem lich su, huy booking, viet danh gia, nhan thong bao.
- Quan tri vien: quan ly user, city, hotel, room, booking, payment, review va thong ke tong quan.

## 1.5. Cong nghe su dung

| Thanh phan | Cong nghe | Vai tro |
| --- | --- | --- |
| Frontend | React, Vite | Xay dung giao dien SPA |
| UI | TailwindCSS | Thiet ke giao dien nhanh, responsive |
| Backend | Node.js, Express.js | Xay dung REST API |
| Database | PostgreSQL | Luu tru du lieu nghiep vu |
| Auth | JWT, bcrypt | Dang nhap, bao mat mat khau, phan quyen |
| Email | Nodemailer | Gui email thong bao/quen mat khau |
| AI | Gemini API, scoring | Chat va goi y phong |
| Deployment | Vercel FE, Node BE | Chay ung dung tren moi truong web |

---

# CHUONG 2. CO SO LY THUYET VA CONG NGHE

## 2.1. Mo hinh ung dung web client-server

He thong duoc thiet ke theo mo hinh client-server. Frontend chay tren trinh duyet, gui request den backend thong qua REST API. Backend tiep nhan request, kiem tra du lieu, thuc hien nghiep vu va truy van PostgreSQL. Ket qua duoc tra ve duoi dinh dang JSON de frontend hien thi.

## 2.2. REST API

REST API giup tach biet giao dien va xu ly nghiep vu. Moi tai nguyen nhu hotel, room, booking, review duoc bieu dien bang cac endpoint rieng. Phuong thuc HTTP nhu GET, POST, PUT/PATCH, DELETE tuong ung voi thao tac doc, tao, cap nhat va xoa.

## 2.3. JWT Authentication

Sau khi dang nhap thanh cong, server cap JWT cho nguoi dung. Token duoc gui kem trong header `Authorization: Bearer <token>` o cac request can xac thuc. Backend giai ma token de xac dinh nguoi dung va quyen truy cap.

## 2.4. Transaction trong dat phong

Nghiep vu dat phong can tranh tinh trang hai nguoi cung dat vuot so phong con lai. He thong su dung transaction va row-level lock bang `SELECT ... FOR UPDATE` de khoa ban ghi ton kho trong qua trinh kiem tra va cap nhat so luong phong.

## 2.5. AI trong he thong

Chuc nang AI gom hai huong: chatbot tra loi cau hoi cua nguoi dung va goi y phong dua tren diem phu hop. Phan scoring co the dua vao gia, so khach, vi tri, hang sao, danh gia va muc do phu hop ngay luu tru. Viec tich hop LLM giup nang cao trai nghiem, nhung can co fallback khi thieu API key.

---

# CHUONG 3. PHAN TICH VA THIET KE HE THONG

## 3.1. Yeu cau chuc nang

### 3.1.1. Nhom khach hang

- Dang ky, dang nhap, xem thong tin ca nhan.
- Tim kiem khach san theo thanh pho, ngay, so khach, gia va tieu chi sap xep.
- Xem chi tiet khach san, anh, tien ich, danh sach phong va danh gia.
- Tao booking theo quy trinh nhieu buoc.
- Chon hinh thuc thanh toan gia lap hoac tra sau.
- Xem lich su booking, huy booking khi hop le.
- Tao danh gia sau khi hoan tat dat phong.
- Nhan thong bao va hoi dap voi tro ly AI.

### 3.1.2. Nhom quan tri vien

- Quan ly thanh pho, khach san, phong va anh.
- Quan ly booking, thanh toan, danh gia va nguoi dung.
- Xem dashboard thong ke tong quan.
- Cap nhat trang thai booking/payment khi can.

## 3.2. Yeu cau phi chuc nang

- Giao dien de su dung, ho tro desktop va mobile.
- API co validation, tra loi loi ro rang.
- Mat khau duoc bam bang bcrypt.
- Phan quyen admin cho cac chuc nang quan tri.
- He thong co cau truc module hoa de de bao tri.
- Du lieu booking phai dam bao tinh nhat quan bang transaction.

## 3.3. So do use case tong quat

```text
                              +-------------------+
                              |   Khach vang lai  |
                              +---------+---------+
                                        |
           +----------------------------+----------------------------+
           |                            |                            |
   Xem trang chu                Tim khach san                Xem chi tiet
           |                            |                            |
           +----------------------------+----------------------------+
                                        |
                              +---------v---------+
                              |     Khach hang    |
                              +---------+---------+
                                        |
        +---------------+---------------+---------------+---------------+
        |               |               |               |               |
   Dang nhap       Dat phong       Thanh toan      Xem booking      Danh gia
        |               |               |               |               |
        +---------------+---------------+---------------+---------------+
                                        |
                              +---------v---------+
                              |       Admin       |
                              +---------+---------+
                                        |
       +------------+----------+----------+----------+----------+------------+
       |            |          |          |          |          |            |
  QL User      QL City    QL Hotel    QL Room   QL Booking  QL Payment  QL Review
```

Prompt Mermaid goi y:

```text
Ve use case diagram cho he thong dat phong khach san thong minh gom actors: Khach vang lai, Khach hang, Admin. Khach vang lai xem trang chu, tim khach san, xem chi tiet. Khach hang ke thua khach vang lai va co dang nhap, dat phong, thanh toan, xem lich su, huy booking, danh gia, nhan thong bao, chat AI. Admin quan ly user, city, hotel, room, booking, payment, review va dashboard.
```

## 3.4. Kien truc tong the

```text
+-------------------+        HTTP/JSON        +----------------------+
|   React Frontend  |  <--------------------> |   Express Backend    |
| Vite + Tailwind   |                         | REST API + Services  |
+---------+---------+                         +----------+-----------+
          |                                              |
          | Browser                                      | SQL
          v                                              v
+-------------------+                         +----------------------+
|  User/Admin UI    |                         |     PostgreSQL       |
| Pages/Components  |                         | Tables + Relations   |
+-------------------+                         +----------------------+
                                                       |
                                     +-----------------+----------------+
                                     |                                  |
                              +------v------+                   +-------v------+
                              | Email SMTP  |                   | Gemini API   |
                              | Nodemailer  |                   | AI Chat      |
                              +-------------+                   +--------------+
```

Prompt Mermaid goi y:

```text
Ve architecture diagram gom React Frontend, Express Backend, PostgreSQL, SMTP Email Service, Gemini API. Frontend goi REST API bang HTTP/JSON. Backend truy van PostgreSQL va goi Email/Gemini khi can. The hien JWT auth va admin/user modules.
```

## 3.5. Cau truc source code

```text
HeThongDatPhongKsanThongMinh_TranQuangAnh/
|-- be/
|   |-- src/
|   |   |-- app.js
|   |   |-- server.js
|   |   |-- config/db.js
|   |   |-- common/
|   |   |-- modules/
|   |   |   |-- auth/
|   |   |   |-- hotel/
|   |   |   |-- room/
|   |   |   |-- booking/
|   |   |   |-- payment/
|   |   |   |-- review/
|   |   |   |-- notification/
|   |   |   |-- admin/
|   |   |   |-- ai/
|   |   |   |-- city/
|   |   |   |-- image/
|-- fe/
|   |-- src/
|   |   |-- api/
|   |   |-- components/
|   |   |-- contexts/
|   |   |-- hooks/
|   |   |-- utils/
|   |   |-- router.jsx
|   |   |-- App.jsx
|-- GVHD/
```

## 3.6. Thiet ke co so du lieu muc logic

```text
+---------+        +----------+        +---------+
| users   |        | bookings |        | rooms   |
|---------| 1    n |----------| n    1 |---------|
| id      +--------+ user_id  +--------+ id      |
| name    |        | room_id  |        | hotel_id|
| email   |        | dates    |        | price   |
| role    |        | status   |        | capacity|
+----+----+        +----+-----+        +----+----+
     |                  |                   |
     |                  |                   | n
     |                  |                   |
     | n                | 1                 | 1
+----v----+        +----v-----+        +----v----+        +--------+
| reviews |        | payments |        | hotels  | n    1 | cities |
|---------|        |----------|        |---------+--------+--------|
| user_id |        | booking_id|       | city_id |        | id     |
| hotel_id|        | amount   |        | name    |        | name   |
| rating  |        | status   |        | address |        +--------+
+---------+        +----------+        +----+----+
                                           |
                                           | 1
                                           | n
                                      +----v-----+
                                      | images   |
                                      |----------|
                                      | hotel_id |
                                      | url      |
                                      +----------+
```

Prompt Mermaid goi y:

```text
Ve ERD cho he thong dat phong khach san gom bang users, cities, hotels, rooms, bookings, payments, reviews, notifications, images, ai_sessions neu can. The hien users 1-n bookings, hotels 1-n rooms, cities 1-n hotels, bookings 1-1/n payments, users/hotels 1-n reviews, users 1-n notifications.
```

## 3.7. Luong dat phong

```text
Nguoi dung
    |
    v
Chon khach san/phong/ngay/so khach
    |
    v
Frontend goi POST /bookings kem JWT
    |
    v
Backend validate du lieu va quyen truy cap
    |
    v
Bat dau transaction
    |
    v
Khoa ton kho phong theo ngay (SELECT ... FOR UPDATE)
    |
    v
Kiem tra phong con trong khoang ngay
    |
    +-- Khong con phong --> Rollback, tra loi loi
    |
    +-- Con phong -------> Tao booking, cap nhat inventory
                              |
                              v
                        Commit transaction
                              |
                              v
                   Tao notification/email neu co
                              |
                              v
                      Tra ket qua ve frontend
```

## 3.8. Thiet ke module backend

Moi module backend gom cac lop/chuc nang chinh:

- `*.route.js`: khai bao endpoint va middleware.
- `*.controller.js`: tiep nhan request, goi service, tra response.
- `*.service.js`: xu ly nghiep vu.
- `*.model.js`: truy van PostgreSQL.
- `*.validate.js`: validate input.

Cach chia nay giup tach biet trach nhiem, giam phu thuoc va giup sinh vien giai thich tot khi bao ve.

## 3.9. Thiet ke frontend

Frontend tach thanh cac nhom:

- `components/pages`: cac man hinh chinh nhu Home, Hotels, HotelDetail, Booking, MyBookings, Profile.
- `components/admin`: cac man hinh quan tri.
- `components/shared`: component dung lai nhu HotelCard, ReviewsSection, AiChatWidget.
- `api`: ham goi backend theo tung domain.
- `hooks`: hook lay du lieu va dong goi state loading/error.
- `contexts`: AuthContext va ToastContext.

---

# CHUONG 4. XAY DUNG VA CAI DAT HE THONG

## 4.1. Cai dat moi truong

Backend:

```bash
cd be
npm install
npm start
```

Frontend:

```bash
cd fe
npm install
npm run dev
```

Chi tiet bien moi truong va loi thuong gap xem `GVHD/phu-luc/HUONG_DAN_CHAY_DEMO.md`.

## 4.2. Chuc nang trang chu va tim kiem

Trang chu cung cap thanh tim kiem, danh sach diem den noi bat, goi y khach san va cac khoi thong tin ve dich vu. Nguoi dung co the nhap thanh pho, ngay nhan/tra phong va so khach de tim phong phu hop.

![Hinh 4.1. Trang chu he thong](anh-minh-hoa/01-trang-chu.png)

## 4.3. Chuc nang danh sach va chi tiet khach san

Nguoi dung xem danh sach khach san, loc va sap xep theo tieu chi nhu gia, diem danh gia, thanh pho. Trang chi tiet hien thi gallery anh, thong tin tong quan, danh sach phong, gia va danh gia cua khach hang.

![Hinh 4.2. Danh sach khach san](anh-minh-hoa/02-danh-sach-khach-san.png)

> Can bo sung anh that sau khi backend co du lieu: `anh-minh-hoa/03-chi-tiet-khach-san.png`, `anh-minh-hoa/04-danh-sach-phong.png`.

![Hinh 4.3. Chi tiet khach san](anh-minh-hoa/03-chi-tiet-khach-san.png)
![Hinh 4.4. Danh sach phong](anh-minh-hoa/04-danh-sach-phong.png)

## 4.4. Chuc nang xac thuc

He thong ho tro dang ky, dang nhap, luu token va bao ve cac route can xac thuc. Backend bam mat khau bang bcrypt va cap JWT sau khi dang nhap thanh cong.

![Hinh 4.5. Man hinh dang nhap](anh-minh-hoa/05-dang-nhap.png)
![Hinh 4.6. Man hinh dang ky](anh-minh-hoa/06-dang-ky.png)

## 4.5. Chuc nang dat phong

Quy trinh dat phong duoc thiet ke theo wizard, giup nguoi dung xac nhan thong tin chuyen di, phong da chon, thong tin lien he va tong tien. Backend kiem tra tinh hop le va tao booking trong transaction.

> Placeholder can chup bo sung khi co tai khoan demo va du lieu phong:

![Hinh 4.7. Dat phong buoc thong tin](anh-minh-hoa/07-dat-phong-buoc-1.png)
![Hinh 4.8. Xac nhan dat phong](anh-minh-hoa/08-dat-phong-xac-nhan.png)
![Hinh 4.9. Dat phong thanh cong](anh-minh-hoa/09-dat-phong-thanh-cong.png)

## 4.6. Chuc nang lich su, danh gia va thong bao

Nguoi dung da dang nhap co the xem cac booking da tao, theo doi trang thai, huy booking neu dieu kien cho phep, viet danh gia va nhan thong bao lien quan.

> Placeholder can chup bo sung sau khi tao booking va notification:

![Hinh 4.10. Lich su dat phong](anh-minh-hoa/10-lich-su-dat-phong.png)
![Hinh 4.11. Viet danh gia](anh-minh-hoa/11-danh-gia.png)
![Hinh 4.12. Thong bao](anh-minh-hoa/12-thong-bao.png)

## 4.7. Chuc nang AI

AI chat ho tro nguoi dung hoi dap ve he thong, khach san va goi y co ban. Chuc nang goi y phong dua tren scoring co the van hanh ke ca khi LLM khong kha dung, phu hop voi dieu kien demo DATN.

> Placeholder can chup bo sung sau khi cau hinh AI/Gemini:

![Hinh 4.13. AI chat widget](anh-minh-hoa/13-ai-chat.png)
![Hinh 4.14. Goi y phong thong minh](anh-minh-hoa/14-goi-y-ai.png)

## 4.8. Chuc nang quan tri

Admin co dashboard va cac man hinh quan ly du lieu. Cac route admin duoc bao ve bang middleware xac thuc va yeu cau role `admin`.

![Hinh 4.15. Admin dashboard](anh-minh-hoa/15-admin-dashboard.png)

> Can bo sung anh that sau khi dang nhap admin: `anh-minh-hoa/16-admin-hotels.png` den `anh-minh-hoa/21-admin-reviews.png`.

![Hinh 4.16. Quan ly khach san](anh-minh-hoa/16-admin-hotels.png)
![Hinh 4.17. Quan ly phong](anh-minh-hoa/17-admin-rooms.png)
![Hinh 4.18. Quan ly dat phong](anh-minh-hoa/18-admin-bookings.png)
![Hinh 4.19. Quan ly nguoi dung](anh-minh-hoa/19-admin-users.png)
![Hinh 4.20. Quan ly thanh toan](anh-minh-hoa/20-admin-payments.png)
![Hinh 4.21. Quan ly danh gia](anh-minh-hoa/21-admin-reviews.png)

---

# CHUONG 5. KIEM THU VA DANH GIA

## 5.1. Phuong phap kiem thu

Do an nen ket hop kiem thu thu cong theo kich ban va kiem thu ky thuat bang cac lenh build/lint. Neu co thoi gian, sinh vien can bo sung unit test cho service booking, auth va admin CRUD.

## 5.2. Bang test case goi y

| Ma TC | Chuc nang | Du lieu vao | Ket qua mong doi | Trang thai |
| --- | --- | --- | --- | --- |
| TC01 | Dang ky | Email hop le, mat khau hop le | Tao tai khoan thanh cong | Can chup minh chung |
| TC02 | Dang nhap | Email/mat khau dung | Tra token va thong tin user | Can chup minh chung |
| TC03 | Tim khach san | Thanh pho, ngay, so khach | Hien thi danh sach phu hop | Can chup minh chung |
| TC04 | Dat phong | Phong con trong khoang ngay | Tao booking thanh cong | Can chup minh chung |
| TC05 | Dat phong het cho | So luong vuot ton kho | Tra loi loi hop le | Can bo sung |
| TC06 | Huy booking | Booking thuoc user | Trang thai booking cap nhat | Can chup minh chung |
| TC07 | Danh gia | Booking hoan tat | Tao review thanh cong | Can chup minh chung |
| TC08 | Admin CRUD hotel | Admin token | Tao/sua/xoa khach san | Can chup minh chung |
| TC09 | User truy cap admin | User token | Bi tu choi 403 | Can bo sung |
| TC10 | AI chat | Cau hoi hop le | Tra cau tra loi/fallback | Can chup minh chung |

## 5.3. Danh gia ket qua

He thong dap ung duoc cac chuc nang chinh cua mot ung dung dat phong khach san truc tuyen. Kien truc source code ro rang, co kha nang mo rong. Nghiep vu dat phong duoc quan tam den tinh nhat quan du lieu. Giao dien frontend co nhieu man hinh va luong thao tac tuong doi day du. Tuy nhien, de dat muc hoan thien cao hon, do an can bo sung migration, seed data, test tu dong va ket noi thanh toan that neu mo rong sau nay.

## 5.4. Ket qua build/chay demo

> Placeholder can chup bo sung tu terminal/backend:

![Hinh 5.1. Ket qua build frontend](anh-minh-hoa/26-build-frontend.png)
![Hinh 5.2. Backend dang chay](anh-minh-hoa/24-terminal-backend.png)
![Hinh 5.3. Frontend dang chay](anh-minh-hoa/25-terminal-frontend.png)

---

# CHUONG 6. KET LUAN VA HUONG PHAT TRIEN

## 6.1. Ket qua dat duoc

Do an da xay dung duoc he thong dat phong khach san thong minh gom frontend, backend va database. He thong co cac chuc nang cot loi: tim kiem khach san, xem chi tiet, dat phong, thanh toan gia lap, danh gia, thong bao, quan tri va AI. Source code duoc chia module ro rang, phu hop voi yeu cau cua mot do an tot nghiep nganh Cong nghe thong tin.

## 6.2. Han che

- Chua co file migration va seed data chinh thuc.
- Chua co bo test tu dong day du.
- Thanh toan moi dung o muc gia lap.
- AI phu thuoc API key va session chat chua luu tru ben vung.
- Chua co co che cache, logging production va monitoring day du.

## 6.3. Huong phat trien

- Tich hop cong thanh toan that nhu VNPay, Momo hoac Stripe.
- Bo sung migration, seed data va CI/CD.
- Xay dung test tu dong cho backend va frontend.
- Cai tien AI recommendation bang du lieu hanh vi nguoi dung.
- Them dashboard thong ke doanh thu, ty le lap day phong, bao cao theo thang.
- Ho tro nhieu ngon ngu va toi uu SEO cho trang khach san.

---

# PHU LUC A. HUONG DAN CHUP ANH VA GAN VAO BAO CAO

Sinh vien chay san pham theo `phu-luc/HUONG_DAN_CHAY_DEMO.md`, chup anh theo `phu-luc/CHECKLIST_ANH_CHUP.md`, dat file vao `GVHD/anh-minh-hoa/`, sau do bo comment placeholder trong cac muc Chuong 4 va Chuong 5.

# PHU LUC B. API

Xem `phu-luc/API_TOM_TAT.md`. Khi nop ban chinh thuc, nen copy bang API vao phu luc va doi chieu lai voi cac file `be/src/modules/**/*.route.js`.

# PHU LUC C. NHAN XET GVHD NOI BO

Xem `phu-luc/DANH_GIA_TOAN_DIEN.md` de biet diem manh, han che va cac viec can uu tien truoc khi bao ve.