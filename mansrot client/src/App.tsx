

export default function App() {
  return (
    <div>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
        <div className="container">
          <a className="navbar-brand fw-bold text-primary" href="#">
            TII logo
          </a>
          <div>
            <a href="#" className="btn btn-login me-2">
              Login
            </a>
            <a href="#" className="btn btn-custom">
              Sign Up
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-primary text-white text-center py-5">
        <div className="container">
          <h1 className="display-4 fw-bold">Connect. Share. Discover.</h1>
          <p className="lead">
            Join a vibrant community and express yourself in new ways.
          </p>
          <a href="#" className="btn btn-light btn-lg">
            Get Started
          </a>
        </div>
      </section>

      {/* Features Section */}
      <section className="container my-5">
        <div className="row text-center">
          <div className="col-md-4 mb-4">
            <div className="card shadow-sm h-100">
              <div className="card-body">
                <h5 className="card-title fw-bold">📢 Share Posts</h5>
                <p className="card-text">
                  Express your thoughts with text, photos, and videos.
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="card shadow-sm h-100">
              <div className="card-body">
                <h5 className="card-title fw-bold">👥 Follow Friends</h5>
                <p className="card-text">
                  Stay updated with people and topics you care about.
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="card shadow-sm h-100">
              <div className="card-body">
                <h5 className="card-title fw-bold">⚡ Engage Instantly</h5>
                <p className="card-text">
                  Like, comment, and interact in real time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-light text-center py-4">
        <p className="mb-0">&copy; {new Date().getFullYear()} MySocial. All rights reserved.</p>
      </footer>
    </div>
  );
}
