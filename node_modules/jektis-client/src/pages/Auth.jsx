import { useState } from 'react';
import { api } from '../api';

export default function Auth({ signup, onLogin }) {
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    try {
      const body = Object.fromEntries(new FormData(e.target));
      onLogin(await api(`/auth/${signup ? 'signup' : 'signin'}`, 'POST', body));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form className="auth" onSubmit={submit}>
      <h2>{signup ? 'Create account' : 'Sign in'}</h2>
      {signup && <input name="name" placeholder="Name" required />}
      <input name="email" type="email" placeholder="Email" required />
      <input name="password" type="password" placeholder="Password" minLength="6" required />
      {error && <p className="error">{error}</p>}
      <button className="btn">{signup ? 'Sign up' : 'Sign in'}</button>
    </form>
  );
}
