import axios from 'axios'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'

type Course = {
  id: number
  name: string
  description: string
  category: string
  level: string
}

const api = axios.create({ baseURL: import.meta.env.VITE_API_BASE_URL || '/api' })

function useCourseData<T>(path: string | null) {
  const [result, setResult] = useState<{ path: string; data?: T; error?: string }>()

  useEffect(() => {
    if (!path) return
    const controller = new AbortController()
    api.get<T>(path, { signal: controller.signal })
      .then(({ data }) => setResult({ path, data }))
      .catch(error => {
        if (controller.signal.aborted) return
        const missing = axios.isAxiosError(error) && error.response?.status === 404
        setResult({ path, error: missing ? 'ไม่พบข้อมูลคอร์สที่เลือก' : 'โหลดข้อมูลคอร์สไม่ได้ กรุณาลองใหม่อีกครั้ง' })
      })
    return () => controller.abort()
  }, [path])

  const current = result?.path === path ? result : undefined
  return {
    data: current?.data,
    loading: !!path && !current,
    error: path ? current?.error : 'ไม่พบรหัสคอร์สที่ถูกต้อง',
  }
}

export function useCourses(category?: string) {
  const path = category ? '/categories/' + encodeURIComponent(category) + '/courses' : '/courses'
  const result = useCourseData<Course[]>(path)
  return { ...result, data: result.data ?? [] }
}

export function useCategories() {
  return useCourseData<string[]>('/categories')
}

export function useCourseDetail() {
  const [params] = useSearchParams()
  const id = params.get('course_id')
  return useCourseData<Course>(id && /^\d+$/.test(id) ? '/courses/' + id : null)
}
