import { Link } from 'react-router-dom'

export default function CourseError({ message }: { message?: string }) {
  return (
    <div role="alert" className="text-center py-20 dark:text-white">
      <p>{message ?? 'ไม่พบข้อมูลคอร์สที่เลือก'}</p>
      <Link className="text-teal-500 underline" to="/Home">กลับไปหน้ารวมคอร์ส</Link>
    </div>
  )
}
