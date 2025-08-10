import {HiLocationMarker} from 'react-icons/hi'
import {BsBriefcaseFill} from 'react-icons/bs'

const SimilarJobs = ({similarJobsDetails}) => {
  const {
    companyLogoUrl,
    employmentType,
    jobDescription,
    location,
    rating,
    title,
  } = similarJobsDetails

  return (
    <li className="bg-gray-800 p-6 rounded-xl shadow-lg text-white hover:shadow-2xl transition duration-300">
      <div className="flex items-center mb-4">
        <img
          src={companyLogoUrl}
          alt="similar job company logo"
          className="w-12 h-12 object-contain mr-4"
        />
        <div>
          <h1 className="text-lg font-semibold">{title}</h1>
          <p className="text-yellow-400">⭐ {rating}</p>
        </div>
      </div>
      <h1 className="text-md font-semibold mb-2">Description</h1>
      <p className="text-gray-300 mb-4">{jobDescription}</p>
      <div className="flex justify-between text-gray-300 text-sm">
        <p className="flex items-center gap-1">
          <HiLocationMarker className="text-lg" /> {location}
        </p>
        <p className="flex items-center gap-1">
          <BsBriefcaseFill className="text-lg" /> {employmentType}
        </p>
      </div>
    </li>
  )
}

export default SimilarJobs
