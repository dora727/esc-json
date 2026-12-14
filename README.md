# esc-json

Kho lưu trữ dữ liệu JSON cho **Eurovision Song Contest (ESC)**, **Junior Eurovision Song Contest (JESC)** và **Eurovision Asia (ESCA)**.

## Dữ liệu hiện có

- **Eurovision (`esc`)**: 1956 – 2026 (71 kỳ, 1.831 bài dự thi)
- **Eurovision Nhí (`jesc`)**: 2003 – 2026 (24 kỳ, 380 bài dự thi)
- **Eurovision Châu Á (`esca`)**: 2026 (1 kỳ, 11 bài dự thi)
- **A Little Bit More (`albm`)**: 2023 – 2026 (các tiết mục bên lề / acoustic / cover; `Song`, `Artist`, `Performance` có thể là mảng nếu một quốc gia có nhiều tiết mục trong cùng năm)

## Cấu trúc thư mục

```text
esc-json/
├── esc-1956-1969.json  # Dữ liệu ESC giai đoạn 1956–1969
├── esc-1970s.json      # Dữ liệu ESC thập niên 1970
├── esc-1980s.json      # Dữ liệu ESC thập niên 1980
├── esc-1990s.json      # Dữ liệu ESC thập niên 1990
├── esc-2000s.json      # Dữ liệu ESC thập niên 2000
├── esc-2010s.json      # Dữ liệu ESC thập niên 2010
├── esc-2020s.json      # Dữ liệu ESC thập niên 2020
├── jesc.json           # Dữ liệu Junior Eurovision
├── esca.json           # Dữ liệu Eurovision Asia
├── albm.json           # Dữ liệu Eurovision: A Little Bit More
├── meta.json           # Thông tin nước đăng cai (hosts) và trạng thái đặc biệt (status)
├── index.js            # Module Node.js tổng hợp toàn bộ dữ liệu
└── index.html          # Giao diện web tĩnh tra cứu dữ liệu
```

## Định dạng dữ liệu

### 1. Dữ liệu bài dự thi

Mỗi năm được nhóm theo mã quốc gia (ví dụ `"SE"`, `"GB-WLS"`, ...):

```json
{
  "2023": {
    "SE": {
      "Country": "Sweden",
      "Artist": "Loreen",
      "Song": "Tattoo",
      "GF": "1",
      "SF1": "2",
      "Performance": "https://youtu.be/..."
    }
  }
}
```

Các trường có thể có:
- `Country`: Tên quốc gia bằng tiếng Anh.
- `Artist`: Tên nghệ sĩ / nhóm nhạc.
- `Song`: Tên bài hát.
- `GF`: Thứ hạng ở Chung kết (`"1"`, `"2"`, ..., `"DSQ"`, `"Withdrawn"`).
- `SF` / `SF1` / `SF2`: Thứ hạng ở vòng Bán kết (tùy thể thức từng năm).
- `Performance`: Đường dẫn video phần trình diễn (nếu có).

### 2. Metadata (`meta.json`)

- `hosts`: Nước chủ nhà theo từng giải và năm (`hosts.<group>.<year>`).
- `status`: Các trường hợp đặc biệt của kỳ thi (`status.<group>.<year>`), gồm `type` (`"cancelled"` như năm 2020, hoặc `"unranked"` như năm 1956) và `reason`.

## Sử dụng trong Node.js

```js
const data = require("./esc-json");

// data.hosts  -> nước đăng cai theo giải và năm
// data.status -> trạng thái đặc biệt (cancelled / unranked)
// data.esc    -> dữ liệu ESC gộp từ tất cả các thập niên
// data.jesc   -> dữ liệu Junior Eurovision
// data.esca   -> dữ liệu Eurovision Asia
// data.albm   -> dữ liệu A Little Bit More
```
