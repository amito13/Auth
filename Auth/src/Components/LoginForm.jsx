import React from 'react'
import Register from './Register'
import Logout from './Logout'
const LoginForm = () => {
    const [error, setError] = React.useState(null);
    const [loading, setLoading] = React.useState(false);
    const [loggedIn, setLoggedIn] = React.useState(false);
    const [showRegister, setShowRegister] = React.useState(false);
   
    const handleLogin = async (e) => {
        e.preventDefault();
        const username = e.target.username.value;
        const password = e.target.password.value;
        try{
            setLoading(true);

            const response = await fetch(import.meta.env.VITE_LOGIN, {
                method: "POST",
                headers:{
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ username, password })
            });
            const data = await response.json()
            console.log(data);
            console.log(data.data.accessToken)
            console.log(data.data.refreshToken)
            if(data.statusCode === 200){
                localStorage.setItem('accessToken', data.data.accessToken);
                localStorage.setItem('refreshToken', data.data.refreshToken);
                console.log('Login successful');
                setLoggedIn(true);
                console.log("token stored");
                localStorage.setItem('username', data.data.user.username);
                localStorage.setItem('role', data.data.user.role);
                
                
            }
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }
    if (showRegister) {
        return <Register />
    }
    if (loggedIn) {
        return (
            <section className="auth-shell">
                <div className="auth-card auth-card--status">
                    <h2>Welcome back, {localStorage.getItem('username')}!</h2>
                   
                    <p>youre {localStorage.getItem('role')}</p>
                    <Logout />
                </div>
            </section>
        )
    }
    if (error) {
        return (
            <section className="auth-shell">
                <div className="auth-card auth-card--status">
                    <h2>Something went wrong</h2>
                    <p className="auth-error">{error}</p>
                </div>
            </section>
        )
    }
  return (
    <section className="auth-shell">
      <div className="auth-card">
        <div className="auth-brand">
          <h1>Sign in</h1>
        </div>
        <form className="auth-form" onSubmit={handleLogin}>
          <div className="auth-field">
            <label htmlFor="username">Username</label>
            <input type="text" id="username" name="username" placeholder="name@example.com" />
          </div>
          <div className="auth-field">
            <label htmlFor="password">Password</label>
            <input type="password" id="password" name="password" placeholder="password" />
          </div>
          <button className="auth-button auth-button--primary" type="submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
        <div className="auth-footer">
          <span>No account?</span>
          <button className="auth-button auth-button--ghost" onClick={() => setShowRegister(true)} type="button">Register</button>
        </div>
      </div>
    </section>
  )
}

export default LoginForm
