type LoginMessageProps = {
  status: 'angel' | 'demon' | ''
  message: string
}

export default function LoginMessage({ status, message }: LoginMessageProps) {
  return (
    <p id="login-message" className={status} role="status">
      {message}
      {status === 'angel' && (
        <span className="angel-wings" aria-hidden="true" />
      )}
      {status === 'demon' && (
        <span className="demon-tail" aria-hidden="true" />
      )}
    </p>
  )
}