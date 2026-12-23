import { useCategories } from "../api/courses"
import AllCourses from "../Components/AllCourses"
import Navbar from "../Components/Navbar"
import Footer from "../Components/Footer"
import Hero from "../Components/Hero"

const Home = () => {
  const { data: categories, error } = useCategories()

  return (
    <div>
      <Navbar />
      <Hero />
      <AllCourses />
      {error && <p role="alert" className="text-center dark:text-white">{error}</p>}
      {categories?.map(category => <AllCourses key={category} category={category} />)}
      <Footer />
    </div>
  )
}

export default Home
