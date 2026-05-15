# Tom tat API chinh

Backend Express lang nghe mac dinh tai `http://localhost:3000`. Frontend dev goi qua proxy `/api`.

## Auth

| Method | Path | Auth | Mo ta |
| --- | --- | --- | --- |
| POST | `/auth/register` | Khong | Dang ky tai khoan |
| POST | `/auth/login` | Khong | Dang nhap, tra JWT |
| GET | `/auth/me` | User | Lay thong tin nguoi dung hien tai |
| POST | `/auth/forgot-password` | Khong | Gui email quen mat khau |

## Khach san, phong, thanh pho

| Method | Path | Auth | Mo ta |
| --- | --- | --- | --- |
| GET | `/hotels` | Optional | Danh sach khach san, filter/search |
| GET | `/hotels/:id` | Khong | Chi tiet khach san |
| GET | `/rooms/:hotelId` | Khong | Danh sach loai phong cua khach san |
| GET | `/cities` | Khong | Danh sach thanh pho |
| GET/POST | `/images` | Tuy route | Quan ly anh |

## Dat phong, thanh toan, danh gia

| Method | Path | Auth | Mo ta |
| --- | --- | --- | --- |
| POST | `/bookings` | User | Tao booking, co transaction va lock |
| GET | `/bookings/me` | User | Lay booking cua toi |
| GET | `/bookings/:id` | User | Chi tiet booking |
| PATCH/PUT | `/bookings/:id/cancel` | User | Huy booking neu hop le |
| POST | `/payments` | User | Tao thanh toan gia lap |
| POST | `/reviews` | User | Tao danh gia |
| GET | `/reviews` | Khong/User | Lay danh gia theo khach san/user tuy route |

## Notification va AI

| Method | Path | Auth | Mo ta |
| --- | --- | --- | --- |
| GET | `/notifications` | User | Lay thong bao cua toi |
| PATCH/PUT | `/notifications/:id/read` | User | Danh dau da doc |
| POST | `/ai/chat` | Optional | Chat voi tro ly AI/Gemini |
| GET | `/ai/recommendations` | Khong | Goi y phong theo scoring |

## Admin

Tat ca endpoint duoi `/admin/*` yeu cau JWT va role `admin`.

- Quan ly users.
- Quan ly cities.
- Quan ly hotels.
- Quan ly rooms/room types.
- Quan ly bookings.
- Quan ly payments.
- Quan ly reviews.

## Ghi chu bao cao

Khi dua vao phu luc DATN, sinh vien nen trich endpoint day du tu cac file `*.route.js` de dam bao khop 100% voi source code.