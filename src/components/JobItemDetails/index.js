import {Component} from 'react'
import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'
import {HiLocationMarker} from 'react-icons/hi'
import {BsBriefcaseFill} from 'react-icons/bs'

import Header from '../Header'
import SimilarJobs from '../SimilarJobs'

const apiStatusCosntant = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  in_progress: 'IN_PROGRESS',
}

class JobItemDetails extends Component {
  state = {
    jobDetailsObject: {},
    similarJobsList: [],
    apiStatus: apiStatusCosntant.initial,
  }

  componentDidMount() {
    this.getJobDetails()
  }

  getJobDetails = async () => {
    this.setState({apiStatus: apiStatusCosntant.in_progress})
    const {match} = this.props
    const {params} = match
    const {id} = params
    const apiUrl = `https://apis.ccbp.in/jobs/${id}`
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(apiUrl, options)
    if (response.ok === true) {
      const fetchedData = await response.json()
      const updatedObject = {
        companyLogoUrl: fetchedData.job_details.company_logo_url,
        companyWebsiteUrl: fetchedData.job_details.company_website_url,
        employmentType: fetchedData.job_details.employment_type,
        id: fetchedData.job_details.id,
        title: fetchedData.job_details.title,
        jobDescription: fetchedData.job_details.job_description,
        skillsList: fetchedData.job_details.skills,
        lifeAtCompanyObject: fetchedData.job_details.life_at_company,
        location: fetchedData.job_details.location,
        packagePerAnnum: fetchedData.job_details.package_per_annum,
        rating: fetchedData.job_details.rating,
      }
      const similarJobsData = fetchedData.similar_jobs.map(eachSimilarJob => ({
        companyLogoUrl: eachSimilarJob.company_logo_url,
        employmentType: eachSimilarJob.employment_type,
        id: eachSimilarJob.id,
        jobDescription: eachSimilarJob.job_description,
        location: eachSimilarJob.location,
        rating: eachSimilarJob.rating,
        title: eachSimilarJob.title,
      }))
      this.setState({
        jobDetailsObject: updatedObject,
        similarJobsList: similarJobsData,
        apiStatus: apiStatusCosntant.success,
      })
    } else {
      this.setState({apiStatus: apiStatusCosntant.failure})
    }
  }

  onRetry = () => {
    this.getJobDetails()
  }

  renderLoaderView = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderFailureView = () => (
    <div>
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
      />
      <h1> Oops! Something Went Wrong </h1>
      <p> We cannot seem to find the page you are looking for. </p>
      <button type="button" onClick={this.onRetry}>
        Retry
      </button>
    </div>
  )

  renderDetails = () => {
    const {jobDetailsObject} = this.state
    const {
      companyLogoUrl,
      companyWebsiteUrl,
      employmentType,
      title,
      jobDescription,
      skillsList,
      lifeAtCompanyObject,
      location,
      rating,
    } = jobDetailsObject

    return (
      <div className="bg-gray-900 text-white p-6 rounded-xl shadow-lg max-w-4xl mx-auto">
        {/* Top section */}
        <div className="flex items-center mb-4">
          <img
            src={companyLogoUrl}
            alt="job details company logo"
            className="w-16 h-16 object-contain mr-4"
          />
          <div>
            <h1 className="text-2xl font-bold">{title}</h1>
            <p className="flex items-center text-yellow-400">⭐ {rating}</p>
          </div>
        </div>

        {/* Location & Type */}
        <div className="flex gap-6 text-gray-300">
          <p className="flex items-center gap-1">
            <HiLocationMarker className="text-lg" /> {location}
          </p>
          <p className="flex items-center gap-1">
            <BsBriefcaseFill className="text-lg" /> {employmentType}
          </p>
        </div>

        <hr className="border-gray-700 my-4" />

        {/* Description */}
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-semibold">Description</h1>
          <a
            href={companyWebsiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:underline"
          >
            Visit
          </a>
        </div>
        <p className="text-gray-300 mt-2">{jobDescription}</p>

        {/* Skills */}
        <h1 className="text-xl font-semibold mt-6 mb-3">Skills</h1>
        <ul className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {skillsList.map(eachSkill => (
            <li
              key={eachSkill.name}
              title={eachSkill.name}
              className="flex items-center bg-gray-800 p-3 rounded-lg line-clamp-3"
            >
              <img
                src={eachSkill.image_url}
                alt={eachSkill.name}
                className="w-10 h-10 mr-3 flex-shrink-0"
              />
              <p className="text-sm sm:text-base  break-words whitespace-normal leading-snug">
                {eachSkill.name}
              </p>
            </li>
          ))}
        </ul>

        {/* Life at Company */}
        <h1 className="text-xl font-semibold mt-6 mb-3">Life at Company</h1>
        <div className="flex flex-col md:flex-row gap-6 items-start">
          <p className="text-gray-300">{lifeAtCompanyObject.description}</p>
          <img
            src={lifeAtCompanyObject.image_url}
            alt="life at company"
            className="rounded-lg shadow-md w-full md:w-1/2"
          />
        </div>
      </div>
    )
  }

  renderSuccessView = () => {
    const {similarJobsList} = this.state

    return (
      <div className="space-y-8 p-6 bg-black min-h-screen">
        {this.renderDetails()}
        <h1 className="text-2xl font-bold text-white">Similar Jobs</h1>
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {similarJobsList.map(eachSimilarJob => (
            <SimilarJobs
              key={eachSimilarJob.id}
              similarJobsDetails={eachSimilarJob}
            />
          ))}
        </ul>
      </div>
    )
  }

  renderResultView = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusCosntant.in_progress:
        return this.renderLoaderView()
      case apiStatusCosntant.failure:
        return this.renderFailureView()
      case apiStatusCosntant.success:
        return this.renderSuccessView()
      default:
        return null
    }
  }

  render() {
    return (
      <>
        <ul className="list-none">
          <Header />
        </ul>
        {this.renderResultView()}
      </>
    )
  }
}

export default JobItemDetails
