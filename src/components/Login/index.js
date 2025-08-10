import {Component} from 'react'
import Cookies from 'js-cookie'

class Login extends Component {
  state = {
    username: '',
    password: '',
    showErrorMsg: false,
    errorMsg: '',
  }

  onSuccess = jwtToken => {
    const {history} = this.props
    Cookies.set('jwt_token', jwtToken, {expires: 30})
    history.replace('/')
  }

  onFailure = errorMsg => {
    this.setState({
      showErrorMsg: true,
      errorMsg,
    })
  }

  onSubmitForm = async e => {
    e.preventDefault()
    const {username, password} = this.state
    const userDetails = {username, password}
    const apiUrl = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const response = await fetch(apiUrl, options)
    const data = await response.json()
    if (response.ok === true) {
      this.onSuccess(data.jwt_token)
    } else {
      this.onFailure(data.error_msg)
    }
  }

  onChangeUsername = event => {
    this.setState({
      username: event.target.value,
      showErrorMsg: false,
    })
  }

  onChangePassword = event => {
    this.setState({
      password: event.target.value,
      showErrorMsg: false,
    })
  }

  renderFormView = () => {
    const {username, password} = this.state
    return (
      <form className="flex flex-col w-full " onSubmit={this.onSubmitForm}>
        <label
          htmlFor="userId"
          className="text-white font-[400] semibold text-sm font-roboto my-2"
        >
          {' '}
          USERNAME{' '}
        </label>
        <input
          type="text"
          id="userId"
          placeholder="Username"
          className=" h-8 w-full text-[16px] font-[300] border-[#475569] border-1 text-[#7e858e] outline-none my-2 py-3 px-3"
          value={username}
          onChange={this.onChangeUsername}
        />
        <label
          htmlFor="passwordId"
          className="text-white font-[400] text-sm font-roboto my-2"
        >
          {' '}
          PASSWORD{' '}
        </label>
        <input
          type="password"
          id="passwordId"
          placeholder="Password"
          className=" h-8 w-full text-[16px] border-[#475569] font-[300] border-1 text-[#7e858e] outline-none my-2 p-2"
          value={password}
          onChange={this.onChangePassword}
        />
        <button
          className="h-10 w-full bg-[#6366f1] text-[#ffffff] font-[500] font-roboto my-4 rounded-lg cursor-pointer"
          type="submit"
        >
          Login
        </button>
      </form>
    )
  }

  render() {
    const {showErrorMsg, errorMsg} = this.state
    return (
      <div className="flex justify-center items-center bg-[#000000] h-screen">
        <div className="flex flex-col justify-center items-center p-10 bg-[#202020] p-5 h-120 w-70 md:w-120 rounded-lg">
          <img
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
            alt="website logo"
            className="h-13 w-45"
          />
          {this.renderFormView()}
          {showErrorMsg ? (
            <p className="text-red-500 text-sm font-light"> *{errorMsg} </p>
          ) : null}
        </div>
      </div>
    )
  }
}

export default Login
