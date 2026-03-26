import Link from "next/link";

export default function OTPVerificationPage() {
  return (
    <main className="otp-page">
      <section className="otp-card">
        <p className="otp-lock">lock</p>
        <h1>ZapConnect</h1>
        <h2>Check your email</h2>
        <p>
          We sent a code to your email. Please enter the 6-digit verification code to continue.
        </p>

        <div className="otp-grid">
          <input aria-label="Digit 1" maxLength={1} />
          <input aria-label="Digit 2" maxLength={1} />
          <input aria-label="Digit 3" maxLength={1} />
          <input aria-label="Digit 4" maxLength={1} />
          <input aria-label="Digit 5" maxLength={1} />
          <input aria-label="Digit 6" maxLength={1} />
        </div>

        <Link href="/dashboard" className="primary-button otp-button">
          Verify and Continue
        </Link>

        <div className="otp-actions">
          <button type="button">Resend OTP</button>
          <span>02:54</span>
        </div>

        <Link href="/login" className="otp-back-link">
          Back to login
        </Link>

        <small>Protected by ZapConnect Security. Need help? Contact Support</small>
      </section>
    </main>
  );
}
