# StudyRats

StudyRats é uma aplicação web desenvolvida em React para organizar sessões de estudo e acompanhar o progresso de aprendizagem.

O projeto permite visualizar sessões de estudo, consultar detalhes de cada sessão, filtrar conteúdos e acompanhar a evolução dos estudos por meio de indicadores e barras de progresso.

## Funcionalidades

- Visualização do resumo geral das sessões de estudo.
- Listagem de sessões de estudo.
- Busca de sessões por matéria.
- Filtro de sessões por status de progresso.
- Visualização dos detalhes de cada sessão.
- Atualização do progresso das sessões.
- Persistência do progresso utilizando `localStorage`.
- Indicadores de desempenho e progresso geral.
- Navegação entre páginas.
- Tratamento de carregamento, erros e mensagens de sucesso.

## Tecnologias utilizadas

- [React](https://react.dev/) — biblioteca para construção de interfaces.
- [JavaScript](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript) — linguagem de programação.
- [Vite](https://vite.dev/) — ferramenta de desenvolvimento e build.
- [React Router](https://reactrouter.com/) — gerenciamento de rotas e navegação.
- HTML5 — estruturação das páginas.
- CSS3 — estilização e responsividade.
- `localStorage` — persistência local do progresso das sessões.

## Pré-requisitos

- Node.js
- npm
- Git

## Como executar o projeto

### 1. Clone o repositório

```bash
git clone https://github.com/BiancaAriga/studyrats-frontend-react.git
```

### 2. Acesse a pasta do projeto

```bash
cd studyrats-frontend-react
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Inicie o servidor de desenvolvimento

```bash
npm run dev
```

Após iniciar o servidor, acesse o endereço disponibilizado pelo Vite no terminal, normalmente `http://localhost:5173/`.

## Estrutura do projeto

```text
studyrats-frontend-react/
├── public/
│   ├── data/
│   │   └── studies.json
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   │   ├── react.svg
│   │   └── vite.svg
│   ├── components/
│   │   ├── Button.jsx
│   │   ├── Button.css
│   │   ├── Header.jsx
│   │   ├── Header.css
│   │   ├── ProgressBar.jsx
│   │   ├── ProgressBar.css
│   │   ├── SearchBar.jsx
│   │   ├── SearchBar.css
│   │   ├── StatCard.jsx
│   │   ├── StatCard.css
│   │   ├── StatusMessage.jsx
│   │   ├── StatusMessage.css
│   │   ├── StudyCard.jsx
│   │   └── StudyCard.css
│   ├── hooks/
│   │   ├── useStudyProgress.js
│   │   └── useStudyStats.js
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── NotFound.jsx
│   │   ├── Studies.jsx
│   │   ├── Studies.css
│   │   └── StudyDetails.jsx
│   ├── services/
│   │   └── studyService.js
│   ├── styles/
│   │   └── global.css
│   ├── utils/
│   │   └── studyUtils.js
│   ├── App.jsx
│   └── main.jsx
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js
```

### Organização das pastas

- **components:** componentes reutilizáveis da interface.
- **hooks:** hooks personalizados para gerenciamento de progresso e estatísticas.
- **pages:** páginas da aplicação.
- **services:** funções responsáveis pela busca e atualização dos dados.
- **styles:** estilos globais.
- **utils:** funções auxiliares.
- **public/data:** arquivo JSON utilizado como fonte inicial dos dados das sessões.