import python from '../Images/pthon.png'
import javascript from '../Images/JS.jpg'
import tensorflow from '../Images/tensorflow.jpg'
import dataScience from '../Images/data-science-R.jpg'
import design from '../Images/uiux_text_2.jpg'
import mobile from '../Images/AppDevelopment.jpg'
import analytics from '../Images/business-data-analysis.jpg'
import devOps from '../Images/DevOps.jpg'
import typescript from '../Images/typescript.jpeg'

const images: Record<number, string> = {
  1: python,
  2: javascript,
  3: tensorflow,
  4: dataScience,
  5: design,
  6: mobile,
  7: analytics,
  8: devOps,
  9: typescript,
}

export default function CoursesImg(courseId: number) {
  return images[courseId] ?? ''
}
