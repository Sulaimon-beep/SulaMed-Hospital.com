import { Link } from 'react-router-dom'
import {useState} from 'react'
export default function ResetPassword() {
    const [modal, setModal] = useState(false);
    return (
        <>
            <div className='bg-container'>
                <div className="auth-container">
                    <div className="auth-side">
                        <div className="auth-wrapper">
                            <div className="auth-form">
                                <div className="auth-header">
                                    <h3>Reset Password</h3>
                                    <div className="icon-wrapper">
                                        <div className="icon"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-facebook" viewBox="0 0 16 16">
                                            <path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951" />
                                        </svg></div>
                                        <div className="icon"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-twitter" viewBox="0 0 16 16">
                                            <path d="M5.026 15c6.038 0 9.341-5.003 9.341-9.334q.002-.211-.006-.422A6.7 6.7 0 0 0 16 3.542a6.7 6.7 0 0 1-1.889.518 3.3 3.3 0 0 0 1.447-1.817 6.5 6.5 0 0 1-2.087.793A3.286 3.286 0 0 0 7.875 6.03a9.32 9.32 0 0 1-6.767-3.429 3.29 3.29 0 0 0 1.018 4.382A3.3 3.3 0 0 1 .64 6.575v.045a3.29 3.29 0 0 0 2.632 3.218 3.2 3.2 0 0 1-.865.115 3 3 0 0 1-.614-.057 3.28 3.28 0 0 0 3.067 2.277A6.6 6.6 0 0 1 .78 13.58a6 6 0 0 1-.78-.045A9.34 9.34 0 0 0 5.026 15" />
                                        </svg></div>
                                    </div>

                                </div>

                                <div className="alert alert-success">
                                     an OTP has been sent to your <span>email address</span> to reset your password.
                                </div>
                                 <div className="input-wrapper">
                                    <label>OTP:</label>
                                    <input type="text"
                                        placeholder='Enter OTP'
                                        className='text-field'
                                        required
                                    />
                                </div>
                                <div className="input-wrapper">
                                    <label>NEW PASSWORD:</label>
                                    <input type="password"
                                        placeholder='Create New Password'
                                        className='text-field'
                                        required
                                    />
                                </div>
                                <div className="alert alert-warning">
                                    <em>At least 8 characters required including uppercase, lowercase, special characters and numbers</em>
                                </div>
                                <div className="input-wrapper">
                                    <label>CONFIRM PASSWORD:</label>
                                    <input type="password"
                                        placeholder='Confirm New Password'
                                        className='text-field'
                                        required
                                    />
                                </div>
                                <div className="auth-footer">
                                </div>
                                <Link to="/"><button className='btn' title='Reset-Password' >Submit</button></Link>
                            </div>
                        </div>
                    </div>

                    <div className="auth-side auth-right">
                        <div className="auth-right-wrapper">
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}