import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Funcionalidades from './components/Funcionalidades'
import Tecnologias from './components/Tecnologias'
import Footer from './components/Footer'
import LoginForm from './components/LoginForm'
import CadastroForm from './components/CadastroForm'
import type { LoginFormData, CadastroFormData } from './types/auth'

// App.tsx — ponto de entrada da aplicação.
// Compõe todos os componentes da página na ordem correta.
// O componente OrdemServicoForm é renderizado dentro de
// Funcionalidades, quando o usuário clica em "Cadastrar".
//
// App também é o componente PAI das modais de Login (RF001) e
// Cadastro de Usuário (RF002): ele controla qual modal está aberta e
// recebe, via callback nas props, os dados enviados por cada formulário.

type ModalAberta = 'login' | 'cadastro' | null

function App() {
  const [modalAberta, setModalAberta] = useState<ModalAberta>(null)
  const [mensagem, setMensagem] = useState('')

  function handleEntrar(dados: LoginFormData) {
    console.log('Login recebido em App:', dados)
    setMensagem(`Bem-vindo(a), ${dados.email}!`)
    setModalAberta(null)
  }

  function handleCadastrar(dados: CadastroFormData) {
    console.log('Cadastro recebido em App:', dados)
    setMensagem(`Cadastro de ${dados.nome} realizado com sucesso!`)
    setModalAberta(null)
  }

  return (
    <>
      <Navbar
        onLoginClick={() => setModalAberta('login')}
        onCadastroClick={() => setModalAberta('cadastro')}
      />
      <main>
        <Hero />
        <Funcionalidades />   {/* ← contém o OrdemServicoForm */}
        <Tecnologias />
      </main>
      <Footer />

      {mensagem && (
        <div
          className="alert alert-success shadow position-fixed bottom-0 end-0 m-3"
          style={{ zIndex: 1080 }}
          role="alert"
        >
          {mensagem}
          <button
            type="button"
            className="btn-close ms-3"
            aria-label="Fechar"
            onClick={() => setMensagem('')}
          />
        </div>
      )}

      {modalAberta === 'login' && (
        <LoginForm
          onFechar={() => setModalAberta(null)}
          onEntrar={handleEntrar}
          onIrParaCadastro={() => setModalAberta('cadastro')}
        />
      )}

      {modalAberta === 'cadastro' && (
        <CadastroForm
          onFechar={() => setModalAberta(null)}
          onCadastrar={handleCadastrar}
        />
      )}
    </>
  )
}

export default App
