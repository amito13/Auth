import React from 'react'
import {useState} from 'react'
const Logout = () => {
    const [loggedOut, setLoggedOut] = React.useState(false);
    const [error, setError] = React.useState(null);
    const [loading, setLoading] = React.useState(false);
    const handlleLogout = async () => {
        try{
            setLoading(true);
            const response = await fetch(import.meta.env.VITE_LOGOUT, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('accessToken')}`
                }
            });
            if (response.ok) {
                setLoggedOut(true);
                localStorage.removeItem('accessToken');
                localStorage.removeItem('refreshToken');
                console.log('Logout successful');
               
            } else {
                setError('Failed to logout');
            }
        }
        catch(error){
            setError('An error occurred');
            console.error(error);
        }
        finally{
            setLoading(false);
        }
        if(loggedOut){
            window.location.reload();
            <LoginForm />

        }
    }
  return (
        <div className="auth-actions">
            <button className="auth-button auth-button--secondary" onClick={handlleLogout} disabled={loading}>
        {loading ? 'Logging out...' : 'Logout'}
      </button>
      {error && <p>{error}</p>}
    </div>
  )
}

export default Logout
