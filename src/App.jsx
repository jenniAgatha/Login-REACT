import './Styles/global.css'
import './Styles/theme.css'
function App() {
  return (
    <>
      <main>
        <section>
          <h1>Login</h1>

          <label>
            Email
            <input type="email" />
          </label>

          <label>
            Senha
            <input type="password" />
          </label>

          <button>Entrar</button>
        </section>
      </main>
    </>
  )
}

export default App
