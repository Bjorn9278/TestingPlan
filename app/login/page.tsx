import Link from 'next/link';

export default function LoginPage() {
  return (
    <main className="login-page">
      <section className="login-card">
        <div className="logo-mark">BL</div>
        <h1>Bella Logistics</h1>
        <p className="subtitle">Employee login portal</p>
        <form className="form">
          <label>Email address<input className="input" type="email" placeholder="name@bellalogistics.com" /></label>
          <label>Password<input className="input" type="password" placeholder="••••••••" /></label>
          <div className="two">
            <label><input type="checkbox" /> Remember me</label>
            <a style={{ textAlign: 'right', color: '#173b75', fontWeight: 700 }} href="#">Forgot password?</a>
          </div>
          <Link className="button" href="/dashboard" style={{ justifyContent: 'center' }}>Login</Link>
        </form>
        <p className="subtitle" style={{ marginTop: 18, marginBottom: 0 }}>MVP demo: authentication flow to be connected to database/auth provider.</p>
      </section>
    </main>
  );
}
