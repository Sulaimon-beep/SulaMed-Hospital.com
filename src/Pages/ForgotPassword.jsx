import { Link } from 'react-router-dom'

export default function ForgotPassword() {
  return (
    <div className="forgot-container">
      <div className="forgot-card">

        <div className="forgot-left">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3064/3064197.png"
            alt="illustration"
            className="forgot-illustration"
          />
        </div>

        <div className="forgot-right">
          <h2>Reset Password</h2>
          <p className="forgot-subtitle">Let us help you recover your account</p>

          <div className="forgot-input-box">
            <input type="email" placeholder="Email*" />
            <span className="forgot-icon">✉</span>
          </div>

          <Link to="/reset-password"><button className="forgot-btn">Reset My Password</button></Link>

          <p className="forgot-back">
            Back to <Link to="/">
                                    <div className="Login">
                                    Login?
                                    </div>
                                    </Link>
          </p>
        </div>

      </div>
    </div>
  );
}