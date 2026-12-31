import React, { useState } from 'react';

export default function AuthModal({ isOpen, onClose, onAuthSuccess }) {
  const [tab, setTab] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (tab === 'login') {
      if (!email.trim()) return;
      onAuthSuccess(`🎉 Welcome back, ${email.trim().split('@')[0]}!`);
    } else {
      if (!name.trim()) return;
      onAuthSuccess(`🍓 Account created! Welcome, ${name.trim()}!`);
    }
    setName('');
    setEmail('');
    setPassword('');
    onClose();
  }

  return (
    <div
      className={`modal-overlay ${isOpen ? 'open' : ''}`}
      aria-hidden={!isOpen}
      role="dialog"
      aria-modal="true"
      aria-label="Account login or sign up"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="modal-box auth-modal-box">
        <button className="close-btn auth-close" onClick={onClose} aria-label="Close modal">
          &times;
        </button>

        <div className="auth-tabs">
          <button
            type="button"
            className={`auth-tab ${tab === 'login' ? 'active' : ''}`}
            onClick={() => setTab('login')}
          >
            Login
          </button>
          <button
            type="button"
            className={`auth-tab ${tab === 'signup' ? 'active' : ''}`}
            onClick={() => setTab('signup')}
          >
            Sign Up
          </button>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {tab === 'login' ? (
            <>
              <h3>Welcome Back! 🍊</h3>
              <p>Sign in to view your fresh orders and saved baskets.</p>
            </>
          ) : (
            <>
              <h3>Create Fresh Account 🍓</h3>
              <p>Join Fresh Basket and enjoy 20% off your first delivery!</p>
              <div className="form-group">
                <label htmlFor="signupName">Full Name</label>
                <input
                  id="signupName"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Alex Johnson"
                  required
                />
              </div>
            </>
          )}

          <div className="form-group">
            <label htmlFor="authEmail">Email Address</label>
            <input
              id="authEmail"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="authPassword">Password</label>
            <input
              id="authPassword"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={tab === 'login' ? 'Enter your password' : 'Minimum 6 characters'}
              minLength={tab === 'signup' ? 6 : undefined}
              required
            />
          </div>
          <button
            type="submit"
            className={`btn ${tab === 'login' ? 'btn-primary' : 'btn-orange'} btn-block btn-lg`}
          >
            {tab === 'login' ? 'Login' : 'Sign Up'}
          </button>
        </form>
      </div>
    </div>
  );
}
