import LoginForm from '../LoginForm'

export default function LoginFormExample() {
  return (
    <LoginForm
      onLogin={(data) => console.log('Login:', data)}
      onRegister={(data) => console.log('Register:', data)}
      onClose={() => console.log('Form closed')}
    />
  )
}