import {Component} from 'react'
import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'
import {BsSearch} from 'react-icons/bs'
import Header from '../Header'
import Profile from '../Profile'
import Employment from '../Employment'
import Salary from '../Salary'
import JobItem from '../JobItem'

const employmentTypesList = [
  {label: 'Full Time', employmentTypeId: 'FULLTIME'},
  {label: 'Part Time', employmentTypeId: 'PARTTIME'},
  {label: 'Freelance', employmentTypeId: 'FREELANCE'},
  {label: 'Internship', employmentTypeId: 'INTERNSHIP'},
]

const salaryRangesList = [
  {salaryRangeId: '1000000', label: '10 LPA and above'},
  {salaryRangeId: '2000000', label: '20 LPA and above'},
  {salaryRangeId: '3000000', label: '30 LPA and above'},
  {salaryRangeId: '4000000', label: '40 LPA and above'},
]

const apiStatusCosntant = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  in_progress: 'IN_PROGRESS',
  no_result: 'NO_RESULT',
}

class Jobs extends Component {
  state = {
    jobsList: [],
    searchInput: '',
    apiStatus: apiStatusCosntant.in_progress,
    activeEmploymentId: [],
    activeSalaryRangeId: salaryRangesList[0].salaryRangeId,
  }

  componentDidMount() {
    this.getJobs()
  }

  getJobs = async () => {
    this.setState({apiStatus: apiStatusCosntant.in_progress})
    const jwtToken = Cookies.get('jwt_token')
    const {searchInput, activeEmploymentId, activeSalaryRangeId} = this.state
    const apiUrl = `https://apis.ccbp.in/jobs?employment_type=${activeEmploymentId.join(
      ',',
    )}&minimum_package=${activeSalaryRangeId}&search=${searchInput}`
    const options = {
      headers: {Authorization: `Bearer ${jwtToken}`},
      method: 'GET',
    }

    const response = await fetch(apiUrl, options)
    if (response.ok) {
      const fetchedData = await response.json()
      const updatedData = fetchedData.jobs.map(eachJob => ({
        companyLogoUrl: eachJob.company_logo_url,
        employmentType: eachJob.employment_type,
        id: eachJob.id,
        jobDescription: eachJob.job_description,
        location: eachJob.location,
        packagePerAnnum: eachJob.package_per_annum,
        rating: eachJob.rating,
        title: eachJob.title,
      }))
      this.setState({
        jobsList: updatedData,
        apiStatus:
          updatedData.length < 1
            ? apiStatusCosntant.no_result
            : apiStatusCosntant.success,
      })
    } else {
      this.setState({apiStatus: apiStatusCosntant.failure})
    }
  }

  onClickEmployment = updatedEmployment => {
    this.setState(
      prevState => {
        let newEmploymentList
        if (prevState.activeEmploymentId.includes(updatedEmployment)) {
          // Remove if already selected
          newEmploymentList = prevState.activeEmploymentId.filter(
            id => id !== updatedEmployment,
          )
        } else {
          // Add if not selected
          newEmploymentList = [
            ...prevState.activeEmploymentId,
            updatedEmployment,
          ]
        }
        return {activeEmploymentId: newEmploymentList}
      },
      this.getJobs, // Fetch new jobs after state update
    )
  }

  onClickSalary = updatedSalary => {
    this.setState(
      {activeSalaryRangeId: updatedSalary},
      this.getJobs, // Fetch new jobs after state update
    )
  }

  onChangeSearchInput = event => {
    this.setState({searchInput: event.target.value})
  }

  onSearchJob = () => {
    this.getJobs()
  }

  onRetry = () => {
    this.getJobs()
  }

  renderLoaderView = () => (
    <div
      className="flex justify-center items-center h-full"
      data-testid="loader"
    >
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderFailureView = () => (
    <div className="flex flex-col items-center justify-center text-center p-6">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
        className="w-72"
      />
      <h1 className="text-white font-bold text-xl mt-4">
        Oops! Something Went Wrong
      </h1>
      <p className="text-gray-400 mb-4">
        We cannot seem to find the page you are looking for.
      </p>
      <button
        type="button"
        onClick={this.onRetry}
        className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
      >
        Retry
      </button>
    </div>
  )

  renderNoJobView = () => (
    <div className="flex flex-col items-center justify-center text-center p-6">
      <img
        src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
        alt="no jobs"
        className="w-72"
      />
      <h1 className="text-white font-bold text-xl mt-4">No Jobs Found</h1>
      <p className="text-gray-400">
        We could not find any jobs. Try other filters.
      </p>
    </div>
  )

  renderSuccessView = () => {
    const {jobsList} = this.state
    return (
      <ul className="space-y-4">
        {jobsList.map(eachJob => (
          <JobItem key={eachJob.id} jobsDetails={eachJob} />
        ))}
      </ul>
    )
  }

  renderFilterView = () => (
    <div className="text-white">
      <h1 className="text-lg font-semibold mb-4">Type of Employment</h1>
      <ul className="space-y-2 mb-6">
        {employmentTypesList.map(eachEmployment => (
          <Employment
            key={eachEmployment.employmentTypeId}
            employmentDetails={eachEmployment}
            onClickEmployment={this.onClickEmployment}
          />
        ))}
      </ul>

      <hr className="border-gray-600 mb-6" />

      <h1 className="text-lg font-semibold mb-4">Salary Range</h1>
      <ul className="space-y-2">
        {salaryRangesList.map(eachSalary => (
          <Salary
            key={eachSalary.salaryRangeId}
            salaryDetails={eachSalary}
            onClickSalary={this.onClickSalary}
          />
        ))}
      </ul>
    </div>
  )

  renderResultView = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusCosntant.in_progress:
        return this.renderLoaderView()
      case apiStatusCosntant.failure:
        return this.renderFailureView()
      case apiStatusCosntant.success:
        return this.renderSuccessView()
      case apiStatusCosntant.no_result:
        return this.renderNoJobView()
      default:
        return null
    }
  }

  render() {
    const {searchInput} = this.state

    return (
      <>
        <Header />
        <div className="flex flex-col md:flex-row bg-black min-h-screen text-white">
          {/* Sidebar */}
          <div className="w-full md:w-1/4 bg-black p-6 space-y-6">
            <Profile />
            <hr className="border-gray-600" />
            {this.renderFilterView()}
          </div>

          {/* Main Content */}
          <div className="flex-1 p-6 space-y-6">
            {/* Search Bar */}
            <div className="flex items-center bg-transparent border border-gray-500 rounded-md overflow-hidden">
              <input
                type="search"
                placeholder="Search"
                value={searchInput}
                onChange={this.onChangeSearchInput}
                className="flex-1 bg-transparent px-4 py-2 text-white outline-none"
              />
              <button
                type="button"
                data-testid="searchButton"
                onClick={this.onSearchJob}
                className="px-4 py-2 h-10 bg-gray-700 hover:bg-gray-600"
              >
                <BsSearch className="text-white" />
              </button>
            </div>

            {/* Job List */}
            {this.renderResultView()}
          </div>
        </div>
      </>
    )
  }
}

export default Jobs
