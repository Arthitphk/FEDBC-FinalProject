# Coding Tech

## เปิดเว็บพร้อม Mock API

รันในโฟลเดอร์ `FinalProject` ที่มีไฟล์ `vite.config.ts`

```sh
npm install
npm run dev
```

เปิด URL ที่ Vite แสดงในเทอร์มินัล โดยปกติคือ [http://localhost:5173/](http://localhost:5173/) เว็บจะพาไปหน้า `/Home` อัตโนมัติ
ข้อมูลคอร์สอ่านจาก [mock/courses.json](mock/courses.json) ซึ่งคัดมาจาก `Final-Project-API/main.py` จึงไม่ต้องเปิด Flask หรือ Replit เพิ่ม วิดีโอบทเรียนยังใช้ YouTube

| คำขอ | ข้อมูลที่ได้ |
| --- | --- |
| `GET /api/courses` | คอร์สทั้งหมด |
| `GET /api/courses/1` | รายละเอียดคอร์สรหัส 1 |
| `GET /api/categories` | รายชื่อหมวดหมู่ที่ไม่ซ้ำกัน |
| `GET /api/categories/Web%20Development/courses` | คอร์สในหมวด Web Development |

ชื่อหมวดหมู่ต้องตรงทั้งตัวพิมพ์เล็กและใหญ่ ถ้าไม่พบรหัสคอร์สหรือหมวดหมู่ API จะส่งสถานะ 404 พร้อมข้อความในฟิลด์ `message`
เมื่อเพิ่มคอร์สใหม่ ให้กำหนดรูปและวิดีโอตามรหัสใน `src/Components/CoursesImg.tsx` และ `src/Components/CoursesVideo.tsx` ด้วย

ใช้ `npm run test:api` เพื่อทดสอบ API หรือ `npm run build` แล้วตามด้วย `npm run preview` เพื่อทดสอบเว็บหลัง build

Mock API ทำงานผ่าน Vite ในโหมด dev และ preview เท่านั้น หากนำเฉพาะ `dist` ไปวางบน static hosting ให้ตั้งค่า `VITE_API_BASE_URL` ใน `.env.local` เป็น URL หลักของ API ที่เข้าถึงได้ก่อน build เช่น `VITE_API_BASE_URL=http://127.0.0.1:81` สำหรับทดสอบกับ Flask ในเครื่อง

## React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type aware lint rules:

- Configure the top-level `parserOptions` property like this:

```js
export default {
  // other rules...
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
    project: ['./tsconfig.json', './tsconfig.node.json'],
    tsconfigRootDir: __dirname,
  },
}
```

- Replace `plugin:@typescript-eslint/recommended` to `plugin:@typescript-eslint/recommended-type-checked` or `plugin:@typescript-eslint/strict-type-checked`
- Optionally add `plugin:@typescript-eslint/stylistic-type-checked`
- Install [eslint-plugin-react](https://github.com/jsx-eslint/eslint-plugin-react) and add `plugin:react/recommended` & `plugin:react/jsx-runtime` to the `extends` list
