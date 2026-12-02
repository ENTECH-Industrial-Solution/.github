# การทำงานร่วมกันใน ENTECH-Industrial-Solution

เอกสารนี้ใช้กับทุก repo ใน org ที่ไม่มี `CONTRIBUTING.md` ของตัวเอง
เป้าหมายคือให้ใครก็ตามในทีมเปิด repo ไหนก็ได้แล้วรัน แก้ และส่งต่องานได้ โดยไม่ต้องถามคนที่เขียน

> repo นี้เป็น **public** อย่าใส่ IP ของหุ่น รหัสผ่าน ชื่อลูกค้า หรือข้อมูลภายในลงในไฟล์ใด ๆ ที่นี่

> **[ข้อเสนอ]** = ทีมยังไม่ได้ตกลงกัน ใช้ไปก่อนได้ ถ้าไม่เห็นด้วยให้เสนอแก้ผ่าน PR (ดูข้อ 7)

---

## 1. Repository

**ชื่อ repo** [ข้อเสนอ] — ตัวพิมพ์เล็กทั้งหมด คั่นด้วย `_` รูปแบบ `<brand>_<robot-or-product>_<what>`

| ใช้ | ไม่ใช้ |
|---|---|
| `quanser_qcar2_sim`, `hiwonder_web_ui`, `entech_dashboard` | `-robot-demo` (ขึ้นต้นด้วย `-` ทำให้คำสั่ง git/shell พัง), `My_Robot_UI`, `Robot-Demo-WebApp` (ตัวพิมพ์ใหญ่/ตัวคั่นปนกัน) |

เปลี่ยนชื่อ repo เดิมได้เลย GitHub redirect URL เก่าให้อัตโนมัติ (แต่ควรอัปเดต remote ในเครื่องด้วย `git remote set-url`)

**การมองเห็น** — สร้าง repo ใหม่เป็น **private** เสมอ จะเปิด public ได้เมื่อมีเหตุผล (เช่น ใช้ในเวิร์กช็อปที่ผู้เรียนต้อง clone) และตรวจแล้วว่าไม่มีความลับในประวัติ commit

**ทุก repo ต้องมี** — `README.md` (ดู [templates/README.template.md](templates/README.template.md)), `.gitignore` (เริ่มจาก [templates/python-ros.gitignore](templates/python-ros.gitignore)) และ description สั้น ๆ ในหน้า repo

## 2. Branch และ Pull Request

- `main` = เวอร์ชันที่รันได้จริง **ห้าม push ตรง** ทุกการเปลี่ยนแปลงเข้าทาง PR
- ชื่อ branch: `<type>/<คำอธิบายสั้น-kebab-case>` เช่น `feature/sdk-bridge`, `fix/isaac-import-6.1`, `docs/install-ubuntu`
  - type: `feature` `fix` `docs` `refactor` `chore` `test`
- PR ต้องได้ **approve จากอีกคนอย่างน้อย 1 คน** ก่อน merge ห้าม approve/merge PR ของตัวเองโดยไม่มีคนดู [ข้อเสนอ]
- ผู้รีวิวตอบภายใน **1 วันทำงาน** ถ้าด่วน (เช่น ก่อนเดโม่ลูกค้า) ทักในแชทได้เลย
- PR เล็กดีกว่า PR ใหญ่: หนึ่ง PR = หนึ่งเรื่อง
- **ชื่อ PR ใช้รูปแบบเดียวกับ commit** (ข้อ 3) เช่น `fix(rospider): stop video in hidden tabs` เพราะชื่อ PR จะกลายเป็น commit บน `main` และเป็นรายการใน release notes
- Merge แบบ **Squash and merge** เพื่อให้ประวัติ `main` อ่านง่าย [ข้อเสนอ]
- ก่อนเดโม่/อบรม: ออก release และให้หุ่น checkout tag นั้น ไม่ใช่ `main` — ดู [RELEASING.md](RELEASING.md)

## 3. Commit

**ตัวตน** — แต่ละคนใช้อีเมลเดียวที่ผูกกับบัญชี GitHub ของตัวเอง **ไม่ใช้บัญชีกลางของบริษัท** เพื่อให้ไล่ได้ว่าใครแก้อะไร

```bash
git config --global user.name  "ชื่อ นามสกุล"
git config --global user.email "อีเมลที่ผูกกับ GitHub"
```

**ข้อความ commit** [ข้อเสนอ] — รูปแบบ `<type>(<scope>): <สรุปสั้น>` ภาษาอังกฤษ ไม่เกิน ~72 ตัวอักษร บอกว่า *ทำอะไร* ส่วน *ทำไม* ใส่ในบรรทัดถัดไปหรือใน PR

```
fix(rospider): stop video in hidden tabs
feat(qcar2_web): add steering slider
docs: install steps for Ubuntu 22.04
```

## 4. ไฟล์: อะไรเก็บที่ไหน

หลักคือ **clone แล้วต้องรันได้** ไฟล์ที่จำเป็นต่อการรันอยู่บน GitHub เสมอ แต่เลือกวิธีเก็บตามชนิดไฟล์

| ชนิดไฟล์ | ตัวอย่าง | เก็บที่ |
|---|---|---|
| ส่วนหนึ่งของหุ่น/โมเดล ไม่เกิน ~50 MB และไม่ค่อยเปลี่ยน | STL/DAE ใน `*_description`, `.usda`, `.xacro`, แผนที่เล็ก | **commit ปกติ** |
| ไฟล์ใหญ่ที่ต้องใช้รัน แต่ออกเป็นรุ่น ๆ | weights `.pt`/`.onnx`, แผนที่ที่สแกนจากหุ่น, dataset | **GitHub Releases** + `scripts/download_assets.sh` (ดู [templates/download_assets.sh](templates/download_assets.sh)) |
| ไฟล์ใหญ่ที่ต้องเปลี่ยนไปพร้อมโค้ดแทบทุกครั้ง | ฉาก USD ขนาดใหญ่ | **Git LFS** — คุยกันก่อนใช้ [ข้อเสนอ] |
| ไฟล์ที่ generate เองได้ | `.venv/`, `node_modules/`, `__pycache__/`, `build/` `install/` `log/`, TensorRT `.engine` | **ไม่เก็บ** — ใช้ `requirements.txt` / `package.json` / สคริปต์ build |
| เอกสารที่ไม่ได้ใช้ตอนรัน | PDF คู่มือ, courseware ของผู้ผลิต | **SharePoint** (โฟลเดอร์ตามแบรนด์) + ลิงก์ใน README |

**ข้อจำกัดของ GitHub** — ไฟล์ใน repo เกิน 50 MiB จะมีคำเตือน เกิน 100 MiB push ไม่ได้ · Release แต่ละไฟล์ต้องไม่เกิน 2 GiB ไม่จำกัดขนาดรวมและ bandwidth · LFS ของ org แบบ Free มีโควตา storage/bandwidth อย่างละ 10 GiB และทุกครั้งที่มีคน clone (รวมผู้เข้าอบรมใน repo public) จะนับโควตาของเรา

**การใช้ Releases**
- ตั้งชื่อ tag ของไฟล์แยกจากเวอร์ชันโค้ด เช่น `assets-v3` และให้สคริปต์ดาวน์โหลดระบุ tag ตายตัว ห้ามดึง "latest"
- ไฟล์เปลี่ยน = ออก release ใหม่ + อัปเดต `assets.sha256` ใน PR เดียวกับโค้ดที่ใช้ไฟล์นั้น อย่าอัปโหลดทับไฟล์เดิม
- repo private ต้องล็อกอิน `gh auth login` บนเครื่อง/หุ่นที่จะดาวน์โหลด

**ความลับ — ห้าม commit เด็ดขาด**

| สิ่งที่ห้าม | ทำแทนด้วย |
|---|---|
| `.env`, key, token, รหัสผ่าน (รวมถึงรหัส default ของหุ่น เช่น Jetson) | ROS parameter, argument หรือ environment variable + `.env.example` ที่มีแต่ค่าตัวอย่าง |
| IP ของหุ่นฮาร์ดโค้ดในโค้ด | parameter / argument / ไฟล์ config ที่ไม่ commit |

ถ้าเผลอ commit ความลับไปแล้ว: **เปลี่ยนรหัส/key นั้นทันที** แล้วค่อยลบออก (การลบไฟล์ไม่ได้ลบจากประวัติ git)

## 5. โค้ด

**Python** — ใช้ [ruff](https://docs.astral.sh/ruff/) ทั้ง lint และ format (`ruff check . && ruff format .`) ความยาวบรรทัด 100 [ข้อเสนอ]
**TypeScript / JavaScript** — ESLint + Prettier ตามที่ตั้งไว้ใน repo
**ROS 2**
- ชื่อ package, node, topic เป็น `snake_case`
- ค่าที่เปลี่ยนตามหุ่น/สถานที่ (IP, port, topic, ความเร็วสูงสุด) ต้องเป็น parameter
- ระบุ ROS distro ที่รองรับใน README และ `package.xml`

**ทุกโปรเจกต์ที่คุยกับหุ่น** ควรมีวิธีรัน *โดยไม่มีหุ่น* (fake robot / sim / `--fake`) เพื่อให้คนอื่นลองและรีวิวได้

**ภาษา** [ข้อเสนอ] — README และ commit เป็นภาษาอังกฤษ (ลูกค้าและผู้ผลิตอ่านได้) คอมเมนต์ในโค้ดใช้ไทยหรืออังกฤษก็ได้ แต่ให้เหมือนกันทั้ง repo

## 6. Web UI ของหุ่น [ข้อเสนอ]

หุ่นตัวใหม่เริ่มจาก [`robot_web_ui`](https://github.com/ENTECH-Industrial-Solution/robot_web_ui) (theme, layout, camera stream, Thai/English) เพื่อให้ทุกหุ่นหน้าตาและวิธีใช้เหมือนกัน

ถ้าใช้ไม่ได้ (เช่น ROS distro ไม่ตรง, หุ่นมี HTTP API ของผู้ผลิตอยู่แล้ว, ต้องรันบน PC แทนบนหุ่น) **คุยกันก่อนเริ่มเขียน** แล้วเลือกอย่างใดอย่างหนึ่ง:
1. เพิ่มความสามารถนั้นเข้า `robot_web_ui` หรือ
2. แยก repo ได้ แต่ใช้ `theme.css` / `ui.css` / `core.js` ชุดเดียวกัน และเขียนเหตุผลไว้ใน README

## 7. แก้เอกสารนี้

เปิด PR เข้า repo [`.github`](https://github.com/ENTECH-Industrial-Solution/.github) เหมือนโค้ดทั่วไป ทุกคนเสนอแก้ได้

กติกาชุดเดียวกันนี้มีอีกฉบับเป็นภาษาอังกฤษใน Agent Skills ของทีม ซึ่ง AI ใช้อ่าน ถ้าแก้กติกาหรือ template ที่นี่ ให้แก้ skill ที่เกี่ยวข้องด้วย ไม่อย่างนั้น AI จะทำงานตามกติกาเก่า
