import {Link, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import {FaHome, FaSuitcase, FaSignOutAlt} from 'react-icons/fa'

const Header = props => {
  const onLogout = () => {
    const {history} = props
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  const onClickLogo = () => {
    const {history} = props
    history.replace('/')
  }

  return (
    <nav className="flex justify-between items-center bg-[#272727] px-4 py-2">
      {/* Logo */}
      <Link to="/" onClick={onClickLogo}>
        <img
          src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
          alt="website logo"
          className="h-8 w-auto"
        />
      </Link>

      {/* Desktop Menu */}
      <ul className="hidden md:flex items-center space-x-6">
        <li className="text-white hover:text-[#4f46e5]">
          <Link to="/">Home</Link>
        </li>
        <li className="text-white hover:text-[#4f46e5]">
          <Link to="/jobs">Jobs</Link>
        </li>
        <li>
          <button
            type="button"
            onClick={onLogout}
            className="bg-[#4f46e5] px-4 py-1 rounded-md text-white hover:shadow-md"
          >
            Logout
          </button>
        </li>
      </ul>

      {/* Mobile Menu (Icons) */}
      <ul className="flex md:hidden items-center space-x-4 text-white text-lg">
        <li>
          <Link to="/">
            <FaHome />
          </Link>
        </li>
        <li>
          <Link to="/jobs">
            <FaSuitcase />
          </Link>
        </li>
        <li>
          <button type="button" onClick={onLogout}>
            <FaSignOutAlt />
          </button>
        </li>
      </ul>
    </nav>
  )
}

export default withRouter(Header)
