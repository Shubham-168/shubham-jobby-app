const NotFound = () => (
  <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 px-4">
    <img
      src="https://assets.ccbp.in/frontend/react-js/jobby-app-not-found-img.png"
      alt="not found"
      className="w-64 h-64 object-contain mb-6"
    />
    <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
      Page Not Found
    </h1>
    <p className="text-gray-600 text-center max-w-md">
      We are sorry, the page you requested could not be found.
    </p>
  </div>
)

export default NotFound
