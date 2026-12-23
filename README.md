# Coding Tech

เว็บเรียนเขียนโปรแกรมและเทคโนโลยีสำหรับโปรเจกต์ **FEDBC Final Project** ผู้เรียนเลือกดูคอร์สตามหมวดหมู่ ค้นหาด้วยชื่อ แล้วเปิดวิดีโอบทเรียนได้จากหน้ารายละเอียดคอร์ส

ข้อมูลตัวอย่างมี **9 คอร์สใน 6 หมวดหมู่** ตั้งแต่ Intro to Python ไปจนถึง Advanced TypeScript และ Machine Learning with TensorFlow เว็บอ่านข้อมูลจาก Mock API ที่มาพร้อมโปรเจกต์ ส่วนวิดีโอเล่นผ่าน YouTube

## เริ่มใช้งาน

เตรียม Git, Node.js และ npm จากนั้นเปิดเทอร์มินัลแล้วรัน

```sh
git clone https://github.com/Arthitphk/FEDBC-FinalProject.git
cd FEDBC-FinalProject/FinalProject
npm ci
npm run dev
```

เปิด URL ที่ Vite แสดงในเทอร์มินัล โดยปกติคือ [http://localhost:5173/](http://localhost:5173/) ลองเลือก **Intro to Python** แล้วกด **รายละเอียดคอร์ส** → **เริ่มเข้าสู่บทเรียน**

## ฟีเจอร์

- ดูคอร์สทั้งหมดหรือเลื่อนดูแต่ละหมวด พร้อมคำอธิบายและระดับความยาก
- ค้นหาชื่อคอร์สบนหน้าจอขนาดกลางขึ้นไป โดยพิมพ์เพียงบางส่วนของชื่อได้
- แชร์ลิงก์ไปยังคอร์สหรือบทเรียนแต่ละรายการได้โดยตรง
- สลับธีมสว่างและมืด โดยเบราว์เซอร์จดจำธีมที่เลือกไว้

## เทคโนโลยี

| ส่วนของเว็บ | เครื่องมือ |
| --- | --- |
| ส่วนติดต่อผู้ใช้ | React 18, TypeScript, Tailwind CSS, Material UI |
| เส้นทางและข้อมูล | React Router, Axios, Mock API บน Vite |
| วิดีโอและการแจ้งเตือน | React Player, SweetAlert2 |

## พัฒนาและเผยแพร่

แอปหลักอยู่ใน [FinalProject/](FinalProject/) รัน `npm run test:api` เพื่อตรวจข้อมูล และ `npm run build` เพื่อสร้างโฟลเดอร์ `dist` สำหรับอัปโหลดผ่าน [Netlify Drop](https://app.netlify.com/drop)

อ่าน [คู่มือสำหรับนักพัฒนา](FinalProject/README.md) สำหรับวิธีเพิ่มคอร์ส เปลี่ยน API ทดสอบ และเผยแพร่เว็บ
