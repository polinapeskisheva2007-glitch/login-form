import { useState } from 'react'
import LoginMessage from './LoginMessage'

export default function App() {
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<'angel' | 'demon' | ''>('')
  const [attempt, setAttempt] = useState(0)
  const [showPassword, setShowPassword] = useState(false)
  const [savedEmail] = useState(() => localStorage.getItem('loginEmail') ?? '')
  return (
    <main>
      <div className="login-panel">
        <h1>Вход в аккаунт</h1>

        <form
          onSubmit={(event) => {
            event.preventDefault()
            setAttempt(previous => previous + 1)

            const data = new FormData(event.currentTarget)
            const email = String(data.get('email') ?? '').trim().toLowerCase()
            const password = String(data.get('password') ?? '')
            if (email === '' || !password) {
              setStatus('')

              const fieldId = email === '' ? 'email' : 'password'
              setMessage(fieldId === 'email' ? 'Введи электронную почту.' : 'Введи пароль.')
              event.currentTarget.querySelector<HTMLInputElement>(`#${fieldId}`)?.focus()

              return
            }
            if (password.length < 8) {
              setStatus('')
              setMessage('Пароль должен содержать минимум 8 символов.')
              return
            }
            if (email === 'angel@example.com' && password === 'Oblako123') {
              setStatus('angel')
              if (data.has('remember')) {
                localStorage.setItem('loginEmail', email)
              } else {
                localStorage.removeItem('loginEmail')
              }
              setMessage('Заходи, мы тебя ждали!')
            } else {
              setStatus('demon')
              setMessage('Ты что чунгачанга, не помнишь пароль?')
            }
          }}
        >
          <div className="field">
            <label htmlFor="email">Электронная почта</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="username"
              defaultValue={savedEmail}
            />
          </div>

          <div className="field">
            <label htmlFor="password">Пароль</label>

            <div className="password-box">
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
              />

              <button
                id="toggle-password"
                type="button"
                aria-label={showPassword ? 'Скрыть пароль' : 'Показать пароль'}
                onClick={() => setShowPassword(previous => !previous)}
              >
                <svg
                  className="lash-eye"
                  width="26"
                  height="26"
                  viewBox="0 0 32 32"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <g className="eye-open">
                    <path d="M3 17 Q16 2 29 17 Q16 30 3 17Z" />
                    <circle cx="16" cy="16.5" r="3" fill="currentColor" />
                    <path d="M8 12.5 L6 9 M16 9.5 V5.5 M24 12.5 L26 9" />
                  </g>
                  <g className="eye-closed">
                    <path d="M3 15 Q16 26 29 15" />
                    <path d="M8 18.5 L5.5 22 M16 20.5 V25 M24 18.5 L26 22" />
                  </g>
                </svg>
              </button>
            </div>
          </div>

          <label htmlFor="remember">
            <input
              id="remember"
              name="remember"
              type="checkbox"
              defaultChecked={savedEmail !== ''}
          />{' '}
            Сохранять сессию
          </label>

          <button type="submit">Войти</button>

          <div className="social-buttons">
            <button type="button">Войти через Telegram</button>
            <button type="button">Войти через GitHub</button>
          </div>
        </form>
      </div>

      <div className="welcome-panel">
        <div className="welcome-copy">
          <h2>
            Твой<br />
            кабинет
          </h2>
          <LoginMessage key={attempt} status={status} message={message} />
        </div>
      </div>
    </main>
  )
}