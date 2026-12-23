import type { Connect, Plugin } from 'vite'
import courses from './courses.json'

const categories = [...new Set(courses.map(course => course.category))]

const handleRequest: Connect.NextHandleFunction = (req, res) => {
  const send = (data: unknown, status = 200) => {
    res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' })
    res.end(JSON.stringify(data))
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD')
    return send({ message: 'Method not allowed' }, 405)
  }

  const path = req.url?.split('?')[0] ?? '/'
  if (path === '/courses') return send(courses)
  if (path === '/categories') return send(categories)

  const detail = path.match(/^\/courses\/(\d+)$/)
  if (detail) {
    const course = courses.find(item => item.id === Number(detail[1]))
    return course ? send(course) : send({ message: 'Course not found' }, 404)
  }

  const category = path.match(/^\/categories\/([^/]+)\/courses$/)
  if (category) {
    let name: string
    try {
      name = decodeURIComponent(category[1])
    } catch {
      return send({ message: 'Invalid category name' }, 400)
    }
    const matches = courses.filter(course => course.category === name)
    return matches.length
      ? send(matches)
      : send({ message: 'No courses found in this category' }, 404)
  }

  send({ message: 'Not found' }, 404)
}

function register(server: { middlewares: Connect.Server }) {
  server.middlewares.use('/api', handleRequest)
}

export const mockApi: Plugin = {
  name: 'mock-course-api',
  configureServer: register,
  configurePreviewServer: register,
}
