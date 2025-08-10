import {Component} from 'react'
import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'

const apiStatusCosntant = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  in_progress: 'IN_PROGRESS',
}

class Profile extends Component {
  state = {
    profileObject: {},
    apiStatus: apiStatusCosntant.initial,
  }

  componentDidMount() {
    this.getProfile()
  }

  getProfile = async () => {
    const token = Cookies.get('jwt_token')
    this.setState({apiStatus: apiStatusCosntant.in_progress})
    const apiUrl = 'https://apis.ccbp.in/profile'
    const response = await fetch(apiUrl, {
      headers: {Authorization: `Bearer ${token}`},
      method: 'GET',
    })
    if (response.ok === true) {
      const fetchedData = await response.json()
      const updatedData = {
        name: fetchedData.profile_details.name,
        profileImageUrl: fetchedData.profile_details.profile_image_url,
        shortBio: fetchedData.profile_details.short_bio,
      }
      this.setState({
        profileObject: updatedData,
        apiStatus: apiStatusCosntant.success,
      })
    } else {
      this.setState({apiStatus: apiStatusCosntant.failure})
    }
  }

  onRetry = () => {
    this.getProfile()
  }

  renderSuccessView = () => {
    const {profileObject} = this.state
    const {name, profileImageUrl, shortBio} = profileObject
    return (
      <div className="bg-[url('https://assets.ccbp.in/frontend/react-js/profile-bg.png')] flex flex-col bg-cover rounded-lg p-6 md:items-start space-y-3 shadow-md max-w-sm w-full">
        <img
          src={profileImageUrl}
          alt="profile"
          className="w-20 h-20 md:w-24 md:h-24 rounded-full border-2 border-white object-cover"
        />
        <h1 className="text-[#6366f1] text-lg md:text-xl font-bold font-Robooto text-left">
          {' '}
          {name}{' '}
        </h1>
        <p className="text-[#272727] font-normal text-sm md:text-base text-left leading-relaxed">
          {' '}
          {shortBio}{' '}
        </p>
      </div>
    )
  }

  renderFailureView = () => (
    <button
      className="bg-[#6366f1] rounded-md px-4 py-2 text-white font-Roboto text-sm md:text-base hover:bg-[#4f46e5] transition"
      type="button"
      onClick={this.onRetry}
    >
      Retry
    </button>
  )

  renderLoaderView = () => (
    <div className="flex justify-center items-center h-32" data-testid="loader">
      <Loader type="ThreeDots" color="#6366f1" height="50" width="50" />
    </div>
  )

  renderProfileView = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusCosntant.success:
        return this.renderSuccessView()
      case apiStatusCosntant.failure:
        return this.renderFailureView()
      case apiStatusCosntant.in_progress:
        return this.renderLoaderView()
      default:
        return null
    }
  }

  render() {
    return (
      <div className="flex justify-center items-center p-4">
        {this.renderProfileView()}
      </div>
    )
  }
}

export default Profile
