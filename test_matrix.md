# TEST MATRIX - MEGAMART REWARD CALCULATOR

## 1. Mục tiêu
Xác minh hệ thống tính điểm thưởng hoạt động đúng theo Business Rule, đặc biệt tại các điểm biên (boundary values).

---

## 2. Business Rules
- MEMBER: 10,000 VND = 1 điểm
- VIP:
  - < 500,000 VND: 10,000 VND = 1 điểm
  - ≥ 500,000 VND: 10,000 VND = 2 điểm
- INVALID TIER: trả về -1

---

## 3. Test Matrix

| Test Case ID | Description | Input (Tier, OrderTotal) | Expected Output |
|-------------|-------------|--------------------------|-----------------|
| TC01 | MEMBER bình thường | ("MEMBER", 200000) | 20 |
| TC02 | VIP dưới ngưỡng biên | ("VIP", 499999) | 49 |
| TC03 | VIP đúng ngưỡng biên | ("VIP", 500000) | 100 |
| TC04 | VIP vượt ngưỡng biên | ("VIP", 500001) | 100 |
| TC05 | MEMBER giá trị nhỏ | ("MEMBER", 10000) | 1 |
| TC06 | MEMBER bằng 0 | ("MEMBER", 0) | 0 |
| TC07 | VIP giá trị nhỏ | ("VIP", 10000) | 1 |
| TC08 | INVALID tier | ("GUEST", 100000) | -1 |
| TC09 | INVALID tier rỗng | ("", 100000) | -1 |
| TC10 | VIP rất lớn | ("VIP", 1000000) | 200 |

---

## 4. Ghi chú kiểm thử

- TC02, TC03, TC04 là **Boundary Value Analysis (BVA)** quan trọng nhất.
- TC08–TC09 kiểm tra **negative testing (invalid input)**.
- TC10 kiểm tra khả năng scale logic VIP double points.
- Làm tròn số dùng `Math.floor()` trong implementation.

---

## 5. Kết luận

Bộ test này đảm bảo:
- Coverage đầy đủ normal case
- Coverage boundary critical (500k)
- Coverage invalid input
- Phát hiện lỗi logic điều kiện (>, >=)

---