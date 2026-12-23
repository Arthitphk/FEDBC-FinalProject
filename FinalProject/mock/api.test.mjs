import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { after, before, test } from 'node:test'
import { createServer } from 'vite'

const courses = JSON.parse(await readFile(new URL('./courses.json', import.meta.url), 'utf8'))
let server
let baseUrl

before(async () => {
  server = await createServer({
    server: { host: '127.0.0.1', port: 0, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  })
  await server.listen()
  baseUrl = 'http://127.0.0.1:' + server.httpServer.address().port + '/api'
})

after(async () => server?.close())

async function request(path, status = 200, method = 'GET') {
  const response = await fetch(baseUrl + path, { method })
  assert.equal(response.status, status, path)
  assert.match(response.headers.get('content-type'), /application\/json/)
  return response.json()
}

test('list and course details match the fixture', async () => {
  assert.deepEqual(await request('/courses'), courses)
  for (const course of courses) {
    assert.deepEqual(await request('/courses/' + course.id), course)
  }
})

test('categories are unique and filter by the full category name', async () => {
  const categories = [...new Set(courses.map(course => course.category))]
  assert.deepEqual(await request('/categories'), categories)
  for (const category of categories) {
    const matches = await request('/categories/' + encodeURIComponent(category) + '/courses')
    assert.deepEqual(matches, courses.filter(course => course.category === category))
  }
})

test('unknown IDs and case mismatches return the original 404 messages', async () => {
  assert.deepEqual(await request('/courses/99999', 404), { message: 'Course not found' })
  assert.deepEqual(await request('/categories/web%20development/courses', 404), {
    message: 'No courses found in this category',
  })
})

test('invalid requests stay within the API and do not return the React page', async () => {
  await request('/categories/%ZZ/courses', 400)
  await request('/courses', 405, 'POST')
  await request('/unknown', 404)
})
