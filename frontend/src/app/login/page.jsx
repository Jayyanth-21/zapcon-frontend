import Link from 'next/link';

export default function LoginPage() {
  return (
    <main className="login-container">
      <div className="login-visual">
        <div className="glass-atrium">
          <h1 className="manrope display-text">The Collaborative Atrium for Zapcom.</h1>
          <p className="inter sub-text">Experience a new way to connect, share, and grow within the global Zapcom community.</p>
        </div>
      </div>

      <div className="login-form-container">
        <div className="login-form-card">
          <div className="brand-header">
            <div className="logo-placeholder"></div>
            <h2 className="manrope">ZapConnect</h2>
          </div>

          <div className="welcome-text">
            <h3 className="manrope">Welcome Back</h3>
            <p className="inter">Please enter your work email to continue.</p>
          </div>

          <form className="form-content">
            <div className="input-group">
              <label className="inter label-text">WORK EMAIL</label>
              <input type="email" placeholder="name@zapcom.com" />
            </div>

            <div className="input-group">
              <label className="inter label-text">PASSWORD</label>
              <input type="password" placeholder="••••••••" />
            </div>

            <Link href="/otp-verification" className="primary-button manrope">
              Login
            </Link>
          </form>

          <div className="form-footer">
            <p className="inter">Secured by Zapcom IT. Need help? <a href="#">IT Support</a></p>
          </div>
        </div>
      </div>
    </main>
  );
}
