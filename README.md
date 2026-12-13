# Portfólio Profissional - Rafael Paolielo Boaro

Aplicação web responsiva em React, TypeScript e Tailwind CSS que centraliza a apresentação de projetos, experiência, formação e habilidades técnicas nas áreas de Engenharia de Dados, Inteligência Artificial Aplicada e Desenvolvimento de Software.

**Site publicado:** [portifolio-web-kohl-seven.vercel.app](https://portifolio-web-kohl-seven.vercel.app/)

## Contexto e Problema

Perfis de GitHub e currículos em PDF dispersam projetos de naturezas diferentes (pipelines de dados, modelos de ML, sistemas em produção e protótipos front-end), dificultando para recrutadores técnicos entender rapidamente os resultados práticos, links de demonstração e competências comprovadas.

Este projeto reúne o portfólio em uma interface navegável, com catálogo filtrável, destaque dos projetos principais e contato rápido em um único endereço.

## Solução Proposta

Single Page Application construída em React com separação entre camada de dados estáticos (`src/data/portfolioData.ts`), tipos TypeScript (`src/types/index.ts`), hooks reutilizáveis e componentes modulares divididos em `sections/` e `ui/`.

```text
src/data/portfolioData.ts (projetos, experiência, formação, stack)
  -> App.tsx (orquestração de seções + scrollspy)
  -> sections/ (Nav, Hero, BootPanel, Featured, AllProjects, Experience, Education, Skills, Footer)
  -> ui/ (Badge, Section, Stat, CopyEmailButton, BackToTop, SocialIcon)
```

## Problemas Resolvidos e Desafios Técnicos

| Problema ou Desafio | Solução Adotada | Resultado / Benefício |
|---|---|---|
| Conteúdo misturado com marcação dificultando atualizações de projetos | Isolamento integral de projetos, textos e links em `src/data/portfolioData.ts` com contratos em `src/types/index.ts` | Novos projetos são adicionados editando apenas a camada de dados |
| Indicação da seção ativa durante a rolagem sem listeners pesados | Hook `useScrollSpy` baseado em `IntersectionObserver` | Navegação responsiva com menor custo de processamento |
| Animações intrusivas para usuários sensíveis a movimento | Uso de Framer Motion e hook `useCountUp` respeitando `prefers-reduced-motion` | Experiência acessível sem perder fluidez visual |
| Componentes extensos e difíceis de manter | Separação em componentes `.tsx` atômicos abaixo de 150 linhas em `sections/` e `ui/` | Código legível e fácil de evoluir |

## Projetos Principais em Destaque na Interface

1. **Hyperspectral Crop Monitoring AI (Competição AI4SDGs 2026):** pipeline modular em Python com Pandas, Parquet, Rasterio e LightGBM para imagens hiperespectrais com validação espacial por blocos, elevando a acurácia de 59,7% para 82,4% e o Macro-F1 para 0,790 em CPU.
2. **CofreSmart — Previsão de Demanda e Estoque Inteligente:** sistema em Python, Pandas, Statsmodels, SQLite e Pytest com controle FEFO, detecção de anomalias e assistente de IA multimodelo (3º lugar na Trilha Einsan Tech do Hackathon Connect 7.0). [Demo online](https://cofre-estoque-inteligente-7uvxcnxc5dhfyr29ifx9vg.streamlit.app/)
3. **Vendas AI — Pipeline ETL e Agente Financeiro:** pipeline ETL tolerante a falhas, dashboard executivo em Streamlit e Plotly e agente financeiro com Function Calling determinístico (Santander Bootcamp 2026 / DIO). [Demo online](https://vendas-ai-bjr7gzhrrkdjsbd6ve6qth.streamlit.app/)
4. **CS50 SQL — Harvard University:** resoluções completas dos exercícios e projeto final ERP em SQLite e PostgreSQL com otimização por índices B-Tree. [Apresentação em vídeo](https://youtu.be/h5ZNNmf-OzM)

## Arquitetura e Tecnologias

| Camada | Tecnologia | Papel na Solução |
|---|---|---|
| Interface | React 19 | Componentes funcionais e hooks |
| Linguagem | TypeScript 7 | Tipagem estrita de props, dados e hooks |
| Build e Dev Server | Vite 8 | Empacotamento rápido e HMR |
| Estilização | Tailwind CSS 4, `clsx`, `tailwind-merge` | Estilização utilitária, responsividade e composição segura de classes |
| Animações | Framer Motion 14 | Transições e microinterações com suporte a `prefers-reduced-motion` |
| Iconografia | Lucide React | Ícones vetoriais leves |
| Qualidade estática | Oxlint | Verificação estática de código |

## Estrutura do Projeto

Os componentes React (`.tsx`) mantêm menos de 150 linhas cada; os dados centralizados (`src/data/portfolioData.ts`, 380 linhas) ficam separados da camada visual:

```text
src/
├── components/
│   ├── sections/
│   │   ├── AllProjects.tsx      # Grade com filtros e catálogo de repositórios
│   │   ├── BootPanel.tsx        # Painel estilo console na seção inicial
│   │   ├── Education.tsx        # Histórico acadêmico e certificações
│   │   ├── Experience.tsx       # Experiência profissional em Data Quality para IA
│   │   ├── Featured.tsx         # Cartões dos quatro projetos em destaque
│   │   ├── Footer.tsx           # Rodapé com links de contato
│   │   ├── Hero.tsx             # Apresentação principal, métricas e CTAs
│   │   ├── Nav.tsx              # Barra de navegação com scrollspy e progresso de leitura
│   │   └── Skills.tsx           # Competências agrupadas por área
│   └── ui/
│       ├── AmbientGlow.tsx      # Efeitos de iluminação de fundo
│       ├── BackToTop.tsx        # Botão flutuante de retorno ao topo
│       ├── Badge.tsx            # Tag reutilizável de tecnologia
│       ├── CopyEmailButton.tsx  # Cópia rápida de e-mail com feedback visual
│       ├── Section.tsx          # Contêiner semântico de seção
│       ├── SectionHeader.tsx    # Cabeçalho padronizado de seção
│       ├── SocialIcon.tsx       # Ícones de redes sociais e contato
│       └── Stat.tsx             # Exibição de métrica com contagem animada
├── data/
│   └── portfolioData.ts         # Dados, links e textos do portfólio (380 linhas)
├── hooks/
│   ├── useCountUp.ts            # Contagem animada com suporte a acessibilidade
│   ├── useScrollSpy.ts          # Detecção da seção ativa via IntersectionObserver
│   └── useTypewriter.ts         # Efeito de digitação controlado
├── types/
│   └── index.ts                 # Interfaces e tipos TypeScript
├── assets/                      # Arquivos estáticos residuais do template Vite (não importados)
├── App.css                      # Folha de estilo residual do template Vite (184 linhas, não importada)
├── App.tsx                      # Composição principal do layout
├── index.css                    # Configuração global do Tailwind e fontes
└── main.tsx                     # Inicialização do React com StrictMode
```

## Decisões Técnicas e Trade-offs

- **Dados em arquivo TypeScript estático em vez de CMS ou API do GitHub:** elimina latência, limites de taxa da API do GitHub e custos de backend, ao custo de exigir edição manual em `src/data/portfolioData.ts` e novo deploy a cada atualização de projeto.
- **Oxlint para lint:** oferece verificação estática muito rápida em desenvolvimento local, sem a complexidade de múltiplos plugins do ESLint.

## Instalação e Execução

Pré-requisitos: Node.js 20+ e npm (ou pnpm).

Linux (Ubuntu / Linux Mint) em Bash ou Windows em PowerShell:

```bash
git clone https://github.com/Rafael-Boaro/portifolio-web.git
cd portifolio-web
npm install
npm run dev
```

Outros comandos disponíveis em `package.json`:

```bash
npm run lint     # Verificação estática com oxlint
npm run build    # Build de produção em dist/
npm run preview  # Pré-visualização local do build
```

## Configuração

O projeto não utiliza variáveis de ambiente nem credenciais. Todo o conteúdo exibido na página fica em `src/data/portfolioData.ts`.

## Resultados e Limitações Conhecidas

- **Resultados verificados:** aplicação publicada em produção na Vercel em [portifolio-web-kohl-seven.vercel.app](https://portifolio-web-kohl-seven.vercel.app/).
- **Limitações conhecidas:**
  - Não há testes automatizados nem métricas de Lighthouse registradas no repositório.
  - Os projetos e métricas exibidos são atualizados manualmente em `src/data/portfolioData.ts` (não há sincronização automática com a API do GitHub).
  - Os arquivos `src/App.css`, `src/assets/hero.png`, `src/assets/react.svg` e `src/assets/vite.svg` permanecem no repositório como sobras do template inicial do Vite, sem uso no código atual.

## Autor

Rafael Paolielo Boaro  
- GitHub: [Rafael-Boaro](https://github.com/Rafael-Boaro)  
- LinkedIn: [rafael-paolielo-boaro](https://www.linkedin.com/in/rafael-paolielo-boaro-1414b135a)  
- Email: [rafaelboaro7@gmail.com](mailto:rafaelboaro7@gmail.com)

## Licença

Distribuído sob a licença MIT. Consulte [`LICENSE`](./LICENSE) para mais informações.
