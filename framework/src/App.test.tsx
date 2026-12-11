import { afterEach, expect, test } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

afterEach(cleanup)

test('показывает приветствие ангела при верных данных', async () => {
  const user = userEvent.setup()
  render(<App />)

  await user.type(screen.getByLabelText('Электронная почта'), 'angel@example.com')
  await user.type(screen.getByLabelText('Пароль'), 'Oblako123')
  await user.click(screen.getByRole('button', { name: 'Войти' }))
  const message = screen.getByRole('status')
  expect(message.textContent).toBe('Заходи, мы тебя ждали!')
  expect(message.classList.contains('angel')).toBe(true)
})

test('показывает демона при неверном пароле', async () => {
  const user = userEvent.setup()
  render(<App />)

  await user.type(screen.getByLabelText('Электронная почта'), 'angel@example.com')
  await user.type(screen.getByLabelText('Пароль'), 'Oblako124')
  await user.click(screen.getByRole('button', { name: 'Войти' }))

  const message = screen.getByRole('status')
  expect(message.classList.contains('demon')).toBe(true)
  expect(message.querySelector('.demon-tail')).not.toBeNull()
})