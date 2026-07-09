# React-formularios
react-formularios prototipo
# Requisitos Funcionais — Autenticação e Cadastro de Usuário

## RF001: Exibição e Interação da Tela de Login

### 1. Descrição

O sistema deve permitir que o usuário acesse a tela de login por meio de uma janela modal (centralizada na página) ao acionar o botão de login principal, possibilitando a autenticação ou o redirecionamento para o cadastro.

### 2. Interface e Campos (Modal de Login)

```
┌────────────────────────────────────────────────────────────┐
│                          [ LOGIN ]                         │
│                                                            │
│    E-mail:                                                 │
│    ┌──────────────────────────────────────────────────┐    │
│    │  Digite seu e-mail...                            │    │
│    └──────────────────────────────────────────────────┘    │
│                                                            │
│    Senha:                                                  │
│    ┌──────────────────────────────────────────────────┐    │
│    │  ••••••••••••••••                                │    │
│    └──────────────────────────────────────────────────┘    │
│                                                            │
│    ┌──────────────────────────────────────────────────┐    │
│    │                  [→]  E N T R A R                │    │
│    └──────────────────────────────────────────────────┘    │
│                                                            │
│                Primeiro acesso? Cadastre-se                │
└────────────────────────────────────────────────────────────┘
```

| Campo / Elemento | Tipo              | Espelhamento / Placeholder      | Comportamento / Restrição                             |
|-------------------|--------------------|-----------------------------------|----------------------------------------------------------|
| Título            | Texto              | "Login"                          | Centralizado no topo da modal.                            |
| E-mail            | Input (Texto)      | "email"                          | Campo obrigatório para inserção do e-mail do usuário.     |
| Senha             | Input (Password)   | "senha"                          | Campo obrigatório, com caracteres ocultos por padrão.      |
| Entrar            | Botão (Submit)     | "ENTRAR [Ícone de Entrar]"       | Dispara o evento `onsubmit` para validação.                |
| Cadastre-se       | Link (Texto)       | "Primeiro acesso? Cadastre-se"  | Texto clicável apenas na palavra "Cadastre-se".            |

### 3. Regras de Negócio e Comportamento

- **Abertura da Modal**: o formulário de login deve ser renderizado em uma janela modal centralizada na tela imediatamente após o clique no botão de login da página principal.
- **Evento de Submissão**: o botão **[ENTRAR]** deve interceptar o envio através do evento `onsubmit`, validando se os campos de e-mail e senha foram preenchidos antes de enviar os dados para autenticação.
- **Redirecionamento**: ao clicar no link "Cadastre-se", a modal deve ser fechada (ou a ação abortada) e o usuário deve ser redirecionado para a página de Cadastro de Usuários.

### 4. Critérios de Aceite

- [ ] A janela de login abre centralizada e bloqueia o fundo da tela (comportamento padrão de modal).
- [ ] Os placeholders "email" e "senha" desaparecem assim que o usuário começa a digitar.
- [ ] O botão "ENTRAR" possui o ícone visual indicado no protótipo.
- [ ] O clique em "Cadastre-se" redireciona o usuário para a URL correta de cadastro.

---

## RF002: Tela de Cadastro de Usuário

### 1. Descrição

O sistema deve permitir a abertura de uma tela de cadastro de usuários por meio de uma janela modal centralizada na página, disparada imediatamente após o acionamento do link ou botão "Cadastre-se". A tela deve coletar os dados cadastrais básicos (Nome, E-mail e Senha) obrigatórios para a criação de uma nova conta no sistema.

### 2. Interface e Campos (Modal de Cadastro)

```
┌──────────────────────────────────────────────────────────┐
│                   Cadastro de Usuário                    │
├──────────────────────────────────────────────────────────┤
│                                                          │
│  Nome                                                    │
│  ┌──────────────────────────────────────────────────┐    │
│  │ Nome                                             │    │
│  └──────────────────────────────────────────────────┘    │
│                                                          │
│  Email                                                   │
│  ┌──────────────────────────────────────────────────┐    │
│  │ Email                                            │    │
│  └──────────────────────────────────────────────────┘    │
│                                                          │
│  Senha                       Confirmar Senha             │
│  ┌────────────────────────┐  ┌────────────────────────┐  │
│  │ Senha                  │  │ Confirmar Senha        │  │
│  └────────────────────────┘  └────────────────────────┘  │
│                                                          │
│  ┌──────────────────────────────────────────────────┐    │
│  │                 [+] Cadastrar                    │    │
│  └──────────────────────────────────────────────────┘    │
│                                                          │
└──────────────────────────────────────────────────────────┘
```

| Campo / Elemento | Tipo              | Espelhamento / Placeholder | Comportamento / Restrição                                                                 |
|-------------------|--------------------|-------------------------------|--------------------------------------------------------------------------------------------|
| Título            | Texto              | "Cadastro de Usuário"        | Centralizado no topo da modal.                                                              |
| Nome              | Input (Texto)      | "Nome"                        | Campo obrigatório. Aceita apenas caracteres alfabéticos e espaços.                          |
| E-mail            | Input (Texto)      | "Email"                       | Campo obrigatório. Deve validar a estrutura padrão de e-mail (exemplo@dominio.com).         |
| Senha             | Input (Password)   | "Senha"                       | Campo obrigatório, com caracteres ocultos por padrão. Disposto lado a lado com "Confirmar Senha". |
| Confirmar Senha   | Input (Password)   | "Confirmar Senha"            | Campo obrigatório, com caracteres ocultos por padrão. Utilizado para dupla validação.        |
| Cadastrar         | Botão (Submit)     | "[+] Cadastrar"               | Dispara o evento de validação e criação da conta. Possui um ícone de adição [+].            |

### 3. Regras de Negócio e Comportamento

- **Abertura da Modal**: a janela de cadastro deve ser renderizada em formato modal centralizada sobre a tela atual, aplicando um efeito de fundo fosco (backdrop) para impedir interações com o resto da página até que seja fechada ou concluída.
- **Layout Responsivo (Lado a Lado)**: os campos "Senha" e "Confirmar Senha" devem ser exibidos na mesma linha horizontal (alinhamento em colunas paralelas), dividindo proporcionalmente o espaço útil da modal.
- **Validação de Redundância (Senhas idênticas)**: ao acionar o botão **[Cadastrar]**, o sistema deve interceptar a submissão e comparar textualmente os valores dos campos "Senha" e "Confirmar Senha". Caso divirjam, o envio deve ser cancelado e um alerta visual de erro deve ser exibido.
- **Obrigatoriedade**: todos os campos de entrada apresentados na interface são de preenchimento obrigatório para a conclusão da ação de cadastro.

### 4. Critérios de Aceite

- [ ] A janela de cadastro abre centralizada de forma fluida a partir do clique em "Cadastre-se".
- [ ] Os campos "Senha" e "Confirmar Senha" permanecem perfeitamente alinhados lado a lado em resoluções desktop.
- [ ] Os placeholders ("Nome", "Email", "Senha", "Confirmar Senha") desaparecem no momento em que o foco é acionado e a digitação é iniciada.
- [ ] O botão "Cadastrar" exibe o ícone [+] antecedendo o texto, conforme especificado no protótipo textual.
- [ ] O sistema impede o cadastro caso haja algum campo em branco ou se as senhas não forem estritamente iguais.
