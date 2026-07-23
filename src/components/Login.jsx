import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [terms, setTerms] = useState(false);
  const navigate = useNavigate();

  const emailError = email !== '' && !emailRegex.test(email);
  const passwordError = password !== '' && !passwordRegex.test(password);

  const isValid =
    email !== '' &&
    password !== '' &&
    emailRegex.test(email) &&
    passwordRegex.test(password) &&
    terms;

  const handleSubmit = (event) => {
    event.preventDefault();
    if (isValid) {
      navigate('/success');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        {emailError && (
          <p className="error">Geçerli bir email adresi giriniz.</p>
        )}
      </div>

      <div>
        <label htmlFor="password">Şifre</label>
        <input
          id="password"
          name="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {passwordError && (
          <p className="error">
            Şifre en az 8 karakter olmalı, büyük/küçük harf, rakam ve özel
            karakter içermeli.
          </p>
        )}
      </div>

      <div>
        <input
          id="terms"
          name="terms"
          type="checkbox"
          checked={terms}
          onChange={(e) => setTerms(e.target.checked)}
        />
        <label htmlFor="terms">Şartları kabul ediyorum</label>
      </div>

      <button type="submit" disabled={!isValid}>
        Login
      </button>
    </form>
  );
}