import {Link} from 'react-router-dom'
import {HiLocationMarker} from 'react-icons/hi'
import {BsBriefcaseFill} from 'react-icons/bs'
import {AiFillStar} from 'react-icons/ai'

const JobItem = props => {
  const {jobsDetails} = props
  const {
    companyLogoUrl,
    employmentType,
    id,
    jobDescription,
    location,
    packagePerAnnum,
    rating,
    title,
  } = jobsDetails

  return (
    <Link to={`/jobs/${id}`} className="block">
      <li className="bg-gray-800 rounded-lg p-5 mb-6 shadow-md hover:shadow-lg transition duration-300">
        {/* Company Logo + Title + Rating */}
        <div className="flex items-center mb-4">
          <img
            src={companyLogoUrl}
            alt="company logo"
            className="w-12 h-12 sm:w-16 sm:h-16 object-contain mr-4"
          />
          <div>
            <h1 className="text-lg sm:text-xl font-semibold text-white">
              {title}
            </h1>
            <div className="flex items-center text-yellow-400">
              <AiFillStar className="mr-1" />
              <span className="text-sm sm:text-base text-white">{rating}</span>
            </div>
          </div>
        </div>

        {/* Location + Employment Type + Package */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4 text-gray-300">
          <div className="flex flex-wrap items-center gap-4 mb-2 sm:mb-0">
            <div className="flex items-center">
              <HiLocationMarker className="mr-1" />
              <p className="text-sm sm:text-base">{location}</p>
            </div>
            <div className="flex items-center">
              <BsBriefcaseFill className="mr-1" />
              <p className="text-sm sm:text-base">{employmentType}</p>
            </div>
          </div>
          <p className="text-sm sm:text-base text-white font-medium">
            {packagePerAnnum}
          </p>
        </div>

        <hr className="border-gray-600 mb-3" />

        {/* Description */}
        <h1 className="text-white font-semibold mb-2">Description</h1>
        <p className="text-gray-400 text-sm leading-relaxed">
          {jobDescription}
        </p>
      </li>
    </Link>
  )
}

export default JobItem
