import Header from '../Header'

export default function HeaderExample() {
  return (
    <Header
      isLoggedIn={true}
      userRole="citizen"
      userName="John Doe"
      onLoginClick={() => console.log('Login clicked')}
      onLogoutClick={() => console.log('Logout clicked')}
    />
  )
}