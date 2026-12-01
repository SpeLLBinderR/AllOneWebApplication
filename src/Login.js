import { useState } from 'react';
import './Login.css';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Login({ onLogin }) {
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));

    // пока поле уже помечено ошибкой — перепроверяем на лету
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = () => {
    const next = {};
    if (!EMAIL_REGEX.test(form.email.trim())) {
      next.email = 'Please enter a valid email address';
    }
    if (form.password.length < 6) {
      next.password = 'Password must be at least 6 characters';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSuccess(true);
    console.log('Logging in:', form.email.trim());

    // Передаём наверх «пользователь залогинен»
    // В демо — небольшая задержка, чтобы было видно сообщение об успехе
    setTimeout(() => onLogin(), 800);

    // В реальном приложении здесь был бы запрос к серверу:
    // fetch('/api/login', { method: 'POST', body: JSON.stringify(form) })
    // .then((res) => res.ok ? onLogin() : setErrors({ email: 'Invalid credentials' }))
  };

  return (
    <div className="page">
      <div className="logo">ALLONE</div>
      <div className="tagline">ALL your needs, ONE app</div>

      <form className="card" onSubmit={handleSubmit} noValidate>
        <h1>Welcome back!</h1>

        <div className="field">
          <label htmlFor="email">Email address</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={handleChange}
            className={errors.email ? 'invalid' : ''}
            autoComplete="email"
          />
          {errors.email && <span className="error">{errors.email}</span>}
        </div>

        <div className="field">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            placeholder="Enter your password"
            value={form.password}
            onChange={handleChange}
            className={errors.password ? 'invalid' : ''}
            autoComplete="current-password"
          />
          {errors.password && <span className="error">{errors.password}</span>}
        </div>

        <button type="submit" className="btn">Log in</button>

        {success && (
          <div className="success">You have logged in successfully! 🎉 One moment</div>
        )}
      </form>
    </div>
  );
}
