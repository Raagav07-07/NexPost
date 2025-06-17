import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import "./Login.css";
import "./Parallax.css";

const Home = () => {
  return (
    <div className="wrapper">
      <div className="parallax-section">
        <div className="parallax-bg2"></div>
        <div className="vh-100 w-100 d-flex align-content-start flex-wrap ">
          <nav className="navbar navbar-expand-lg navbar-light w-100 px-5">
            <a className="navbar-brand" href="#">
              <h4 className="font-poppinsb">NexPost</h4>
            </a>
            <button
              className="navbar-toggler"
              type="button"
              data-toggle="collapse"
              data-target="#navbarNav"
              aria-controls="navbarNav"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav me-auto">
                <li className="nav-item active">
                  <a className="nav-link mx-3 " href="#">
                    Home
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link mx-3" href="#">
                    Features
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link mx-3" href="#">
                    Pricing
                  </a>
                </li>
              </ul>
              <div className="d-flex ">
                <a className="btn mx-2 btn-primary" href="/login">
                  Connect with Twitter
                </a>
              </div>
            </div>
          </nav>
        </div>
        <div className="center-button-container ">
          <h3>NexPost , An innovative step in your social life</h3>
          <a className="btn btn-primary btn-lg " href="/schedule">
            Schedule Your Post
          </a>
        </div>
      </div>
      <div className="parallax-section">
        <div className="parallax-bg1"></div>
        <div className="d-flex flex-column align-items-center justify-content-center vh-100 vw-100">
          <h1>Your companian for you social media</h1>
          <h2>Upload , Generate , Schedule</h2>
          <h3>Leverage the power of AI</h3>
        </div>
      </div>
    </div>
  );
};

export default Home;
