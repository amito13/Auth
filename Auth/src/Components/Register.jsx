import React from 'react'
import {useState} from 'react'

const Register = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);
    const handleRegister = async (e) => {
    e.preventDefault();
    const email = e.target.email.value.trim().toLowerCase();
    if (!email) {
        setError('Email is required');
        return;
    }
    const username = e.target.username.value.trim().toLowerCase();
    if (!username) {
        setError('Username is required');
        return(
            <section className="auth-shell">
                <div className="auth-card auth-card--status">
                    <h2>Something went wrong</h2>
                    <p className="auth-error">{error}</p>
                </div>

            </section>
            )
    }
    if (username.length < 3) {
        setError('Username must be at least 3 characters long');
        return(
            <section className="auth-shell">
                <div className="auth-card auth-card--status">
                    <h2>Something went wrong</h2>
                    <p className="auth-error">{error}</p>
                </div>

            </section>
            )
    }
    if (username.length < 3) {
        setError('Username must be at least 3 characters long');
        return(
            <section className="auth-shell">
                <div className="auth-card auth-card--status">
                    <h2>Something went wrong</h2>
                    <p className="auth-error">{error}</p>
                </div>

            </section>
            )
    }
    const password = e.target.password.value;
    const role = e.target.role.value;
    try{
        setLoading(true);
        const response = await fetch(import.meta.env.VITE_REGISTER, {
            method: "POST",
            headers:{
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, username, password, role })
           
        })
        console.log(response);
        if (response.ok) {
            setSuccess(true);
        }
    } catch (error) {
        setError(error.message);
    } finally {
        setLoading(false);
    }
    if(success){
        window.location.reload();
        <LoginForm />
    }
}
  return (
    <section className="auth-shell">
      <div className="auth-card">
        <div className="auth-brand">
          <h1>Create account</h1>
        </div>
        <form className="auth-form" onSubmit={handleRegister}>
          <div className="auth-field">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" placeholder="email@example.com" />
          </div>
          <div className="auth-field">
            <label htmlFor="username">Username</label>
            <input type="text" id="username" name="username" placeholder="username" />
          </div>
          <div className="auth-field">
            <label htmlFor="password">Password</label>
            <input type="password" id="password" name="password" placeholder="password" />
          </div>
          <div className="auth-field">
            <label htmlFor="role">Role</label>
            <input type="text" id="role" name="role" placeholder="USER or ADMIN" /> 
          </div>
          <button className="auth-button auth-button--primary" type="submit" disabled={loading}>
            {loading ? 'Registering...' : 'Register'}
          </button>
          {success && <p className="auth-success">Registration successful!</p>}
        </form>
      </div>
    </section>
  )
}

export default Register
