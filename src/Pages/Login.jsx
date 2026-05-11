import { Link } from 'react-router-dom'
export default function Login() {
  return (
    
    <div className="container">
      <div className="card">

        <div className="left">
          <h1>Sign in</h1>
          <p className="subtitle">Enter your credentials to log in</p>


          <div className="roles">
            <div className="role admin">Admin</div>
            <div className="role doctor">Doctor</div>
            <div className="role patient">Patient</div>
          </div>


          <div className="input-group">
            <label>Username*</label>
            <input type="text" defaultValue="clinivaAdmin" />
          </div>

          <div className="input-group">
            <label>Password*</label>
            <div className="password-box">
              <input type="password" defaultValue="12345678" />
              <span className="eye">👁️</span>
            </div>
          </div>

          <div className="options">
            <div className="remember">
              <input type="checkbox" />
              <span>Remember me</span>
            </div>
            <Link to="/forgot-password">
                                    <div className="text">
                                    Forgot Password?
                                    </div>
                                    </Link>
          </div>

          <Link to='/dashboard'><button className="login-btn" title="Login"> Login</button></Link>

          <p className="signup">
            Don't have an account? <span>Sign up</span>
          </p>

          <div className="socials">
            <div className="icon">G</div>
            <div className="icon">f</div>
            <div className="icon"></div>
          </div>
        </div>

        <div className="right">
          <div className="circle"></div>
          <img
            src="sula.png"
            alt="My Logo"
            className="boat"
          />
        </div>

      </div>
    </div>

  );
}