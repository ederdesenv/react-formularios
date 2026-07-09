// src/types/auth.ts
// Tipagens usadas pelos formulários de Login (RF001) e Cadastro (RF002)

// ── RF001: Login ────────────────────────────────────────────────────────────
export interface LoginFormData {
  email: string
  senha: string
}

export interface LoginFormProps {
  /** Fecha a modal sem realizar nenhuma ação */
  onFechar: () => void
  /** Callback disparado para o componente pai com os dados validados do login */
  onEntrar: (dados: LoginFormData) => void
  /** Disparado ao clicar em "Cadastre-se": fecha o login e abre o cadastro */
  onIrParaCadastro: () => void
}

// ── RF002: Cadastro de Usuário ──────────────────────────────────────────────
export interface CadastroFormData {
  nome: string
  email: string
  senha: string
  confirmarSenha: string
}

export interface CadastroFormProps {
  /** Fecha a modal sem realizar nenhuma ação */
  onFechar: () => void
  /** Callback disparado para o componente pai com os dados validados do cadastro */
  onCadastrar: (dados: CadastroFormData) => void
}
