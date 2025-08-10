import {Link} from 'react-router-dom'
import Header from '../Header'

const Home = () => (
  <>
    <Header />
    <div className="flex flex-col justify-start items-start bg-[url('https://assets.ccbp.in/frontend/react-js/home-sm-bg.png')] md:bg-[url('https://assets.ccbp.in/frontend/react-js/home-lg-bg.png')] bg-cover bg-center min-h-screen">
      <div className="text-white px-4 sm:px-10 py-10 sm:py-20 max-w-3xl">
        <h1 className="font-bold text-3xl sm:text-5xl leading-tight sm:leading-snug font-roboto mb-6">
          Find The Job That Fits Your Life
        </h1>
        <p className="font-normal text-base sm:text-2xl font-roboto mb-8">
          Millions of people are searching for jobs, salary information, and
          company reviews. Find the job that fits your abilities and potential.
        </p>
        <Link to="/jobs">
          <button
            type="button"
            className="bg-[#4f46e5] rounded-md text-white font-semibold px-4 py-2 hover:shadow-lg hover:cursor-pointer transition duration-300"
          >
            Find Jobs
          </button>
        </Link>
      </div>
    </div>
  </>
)

export default Home
