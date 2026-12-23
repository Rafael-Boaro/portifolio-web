import {
  ContactLink,
  SkillGroup,
  ProjectCategory,
  ProjectCase,
  EducationItem,
  BootLine,
} from "../types";

export const GITHUB_BASE_URL = "https://github.com/Rafael-Boaro";
export const CERTIFICATIONS_URL =
  "https://linkedin.com/in/rafael-paolielo-boaro-1414b135a/details/certifications/";
export const repoUrl = (slug: string): string => `${GITHUB_BASE_URL}/${slug}`;

export const SECTION_IDS = [
  "competencias",
  "experiencia",
  "destaques",
  "cases",
  "formacao",
];

export const contacts: ContactLink[] = [
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/rafael-paolielo-boaro-1414b135a",
  },
  {
    id: "github",
    label: "GitHub",
    href: GITHUB_BASE_URL,
  },
  {
    id: "email",
    label: "Email",
    href: "mailto:rafaelboaro7@gmail.com",
  },
];

export const skills: SkillGroup[] = [
  {
    group: "Linguagens & Back-End",
    items: ["Python", "SQL", "TypeScript/JavaScript", "FastAPI", "Bash"],
  },
  {
    group: "Dados & Bancos",
    items: [
      "Pipelines ETL/ELT",
      "Modelagem Relacional",
      "Otimização SQL",
      "Data Quality",
      "Pandas",
      "NumPy",
      "SciPy",
      "PyArrow/Parquet",
      "Rasterio",
      "SQLite / MySQL",
      "Streamlit",
      "Plotly",
    ],
  },
  {
    group: "IA & Machine Learning",
    items: [
      "Visão Computacional",
      "Data-Centric AI",
      "Golden Evaluation Sets",
      "LightGBM",
      "Scikit-Learn",
      "PyTorch",
      "TensorFlow",
      "Statsmodels",
      "LLMs & RAG",
      "Function Calling determinístico",
      "Prompt Engineering",
    ],
  },
  {
    group: "Nuvem, Automação & Engenharia",
    items: [
      "AWS Step Functions",
      "n8n",
      "Webhooks",
      "Docker",
      "Pytest",
      "Git/GitHub",
      "Linux",
      "React",
      "Tailwind CSS",
    ],
  },
];

export const categories: ProjectCategory[] = [
  "Todos",
  "Dados & ML",
  "IA & Agentes",
  "Automação & Cloud",
  "Dados & Produtos",
];

export const allProjects: ProjectCase[] = [
  {
    slug: "hyperspectral-crop-monitoring-ai",
    title: "Monitoramento Agrícola por Imagens de Satélite",
    tag: "AI4SDGs 2026 • Líder Técnico (Dados & IA)",
    category: "Dados & ML",
    featured: true,
    problem:
      "Identificar tipos de plantação em imagens hiperespectrais com centenas de faixas de luz é complexo e gera métricas enganosas quando pixels vizinhos se misturam entre treino e teste.",
    solution:
      "Como Líder Técnico e Engenheiro de Dados/IA da equipe Código R, criei um pipeline em Python (Pandas, PyArrow/Parquet, Rasterio, Scikit-Learn e LightGBM) que limpa cubos hiperespectrais e gera 245 variáveis. Apliquei validação por blocos geográficos 16x16 para avaliar o modelo de forma honesta rodando 100% em CPU.",
    result:
      "Elevou a acurácia global na base de referência Indian Pines de 59,7% para 82,4% (Macro-F1 de 0,502 para 0,790 e Kappa 0,798), rodando o pipeline completo em 42,5 segundos em CPU.",
    stack: ["Python", "PyArrow/Parquet", "Rasterio", "LightGBM", "Scikit-Learn"],
    href: repoUrl("hyperspectral-crop-monitoring-ai"),
  },
  {
    slug: "cofre-estoque-inteligente",
    title: "CofreSmart: Previsão de Demanda e Estoque Inteligente",
    tag: "3º Lugar Hackathon Connect 7.0 • Líder Técnico",
    category: "Dados & ML",
    featured: true,
    problem:
      "Cofres refrigerados de medicamentos de alto custo registram cada retirada, mas esses dados ficam parados sem prever demanda, controlar validade nem orientar quando e quanto comprar.",
    solution:
      "Como Líder Técnico e desenvolvedor principal, construí um sistema em 6 camadas (Python, Pandas, Statsmodels, Plotly, Streamlit, SQLite e Pytest) com previsão de consumo, ponto de pedido (95% de nível de serviço), controle de validade FEFO e detecção de anomalias. Integrei um assistente de IA ancorado em cálculos prontos em Python para responder ao gestor sem inventar números.",
    result:
      "3º lugar na Trilha Einsan Tech no Hackathon Connect 7.0 (14º geral entre 76 participantes, nota média 8,5/10), com 40 testes automatizados e painel ao vivo usando dados simulados no formato do hardware.",
    stack: ["Python", "Pandas", "Statsmodels", "Streamlit", "SQLite", "Pytest"],
    href: repoUrl("cofre-estoque-inteligente"),
    liveUrl: "https://cofre-estoque-inteligente-7uvxcnxc5dhfyr29ifx9vg.streamlit.app/",
    liveLabel: "Ver demo ao vivo",
  },
  {
    slug: "portal-prof-richard",
    title: "Portal Prof. Richard: Analytics LGPD e Assistente em Produção",
    tag: "Em produção • Dados, Analytics & Automação",
    category: "Dados & Produtos",
    featured: true,
    problem:
      "Um professor precisava reenviar listas de exercícios manualmente por WhatsApp e não tinha visibilidade real de quais livros ou materiais geravam mais interesse e cliques para compra.",
    solution:
      "Reestruturei o portal de ponta a ponta (PHP 8.2, React, TypeScript, MySQL com 18 migrações e Docker), criando um painel de analytics próprio sem cookies (LGPD) com funil de interesse e conversão por livro e loja. Também implementei um assistente de busca determinístico ligado ao catálogo do banco, com custo zero de API externa e sem risco de inventar itens ou preços.",
    result:
      "Em produção atendendo o Prof. Richard e seus alunos; assistente validado em 57 cenários reais com 98,2% de acerto (56/57), tempo médio de 1,4 ms e 0 itens inventados.",
    stack: ["MySQL", "Analytics LGPD", "PHP 8.2", "React", "TypeScript", "Docker"],
    href: repoUrl("portal-prof-richard"),
    liveUrl: "https://profrichard.com.br/",
    liveLabel: "Abrir site em produção",
  },
  {
    slug: "vendas-ai",
    title: "Vendas AI: Limpeza de Planilhas e Analista Financeiro com IA",
    tag: "Santander Bootcamp 2026 • ETL & Agente de IA",
    category: "IA & Agentes",
    featured: true,
    problem:
      "Planilhas comerciais chegam com acentos quebrados, separadores variados, moedas misturadas (real e dólar) e duplicatas, atrasando relatórios e gerando risco de erro ao consultar LLMs.",
    solution:
      "Desenvolvi a aplicação completa em Python (Pandas, OpenPyXL, Plotly, Streamlit e SDKs OpenAI/Anthropic), automatizando a limpeza de CSV/Excel com relatório de qualidade de dados e painel executivo. Criei o agente financeiro Fin usando funções determinísticas fechadas sobre os cálculos reais, evitando alucinações numéricas e suportando vários provedores de IA.",
    result:
      "Aplicação publicada online para demonstração interativa com upload de planilhas reais e duas bases de vendas de exemplo.",
    stack: ["Python", "Pandas", "Streamlit", "Plotly", "Function Calling"],
    href: repoUrl("vendas-ai"),
    liveUrl: "https://vendas-ai-bjr7gzhrrkdjsbd6ve6qth.streamlit.app/",
    liveLabel: "Ver demo ao vivo",
  },
  {
    slug: "harvard-cs50-sql",
    title: "Banco de Dados Relacional de ERP — Harvard CS50 SQL",
    tag: "Certificado Harvard • Modelagem & SQL",
    category: "Dados & Produtos",
    problem:
      "Bancos de dados mal modelados causam cadastros duplicados, perda de histórico de preços e consultas lentas conforme o volume de pedidos cresce.",
    solution:
      "Concluí individualmente os 20 conjuntos práticos do CS50 SQL de Harvard e projetei o banco relacional de um ERP de varejo usando SQLite, MySQL e Python. Estruturei tabelas normalizadas, regras de integridade, visões consolidadas de faturamento e índices para acelerar buscas por cliente e pedido.",
    result:
      "100% das 20 entregas aprovadas com certificado oficial da Universidade de Harvard e apresentação em vídeo publicada.",
    stack: ["SQL", "SQLite", "MySQL", "Modelagem ER", "Índices B-Tree"],
    href: repoUrl("harvard-cs50-sql"),
    liveUrl: "https://youtu.be/h5ZNNmf-OzM",
    liveLabel: "Assistir apresentação",
  },
  {
    slug: "edge-voice-hub",
    title: "Edge Voice Hub: Assistente de Voz 100% Offline em Hardware",
    tag: "Em desenvolvimento • Meetup AI Agents Hub #02 (27/01/2027)",
    category: "IA & Agentes",
    problem:
      "Assistentes de voz comuns dependem da nuvem, enviam dados sensíveis de saúde e finanças para terceiros e param de funcionar quando a internet cai.",
    solution:
      "Idealizei e documentei um assistente físico de voz offline em ESP32-S3 N16R8 com display TFT IPS 1,3\" ST7789 conectado a servidor local Python (FastAPI, SQLite, Pydantic, Faster-Whisper, Llama 3.2/Ollama e Piper TTS). Defini o contrato JSON, funções determinísticas sem SQL de LLM, guardrail de saúde e modo autônomo com fila offline.",
    result:
      "Em preparação para apresentação no Meetup AI Agents Hub Brasil #02 (online, 27/01/2027 às 19h); arquitetura e pinagem publicadas, com placa principal e peças da Shopee recebidas e testes de firmware/PSRAM pendentes.",
    stack: ["FastAPI", "SQLite", "Ollama", "Faster-Whisper", "ESP32-S3", "MicroPython"],
    href: repoUrl("edge-voice-hub"),
  },
  {
    slug: "agentes",
    title: "Ecossistema de 7 Agentes de IA para Automação de Engenharia",
    tag: "Uso diário real • Multi-Agentes",
    category: "Automação & Cloud",
    problem:
      "Usar IA no dia a dia de engenharia sem regras fixas produz entregas inconsistentes, revisões rasas e risco de alterar arquivos fora do escopo.",
    solution:
      "Projetei e mantive 7 agentes declarativos em Markdown/YAML no Google Antigravity, separando especialidades de Dados/Python, Revisão de Código, Governança Git, Full Stack, Front-end, UX e Mentoria. Apliquei menor privilégio de ferramentas para impedir execução indevida de comandos por agentes consultivos.",
    result:
      "Em uso diário ativo no ambiente de desenvolvimento para padronizar documentação, revisão técnica e versionamento dos projetos do portfólio.",
    stack: ["Agentes de IA", "Automação", "Prompt Engineering", "Git/GitHub"],
    href: repoUrl("agentes"),
  },
  {
    slug: "ml-metricas-avaliacao-mnist",
    title: "Avaliação Rigorosa de Classificadores e CNN no MNIST",
    tag: "Machine Learning • Métricas do Zero",
    category: "Dados & ML",
    problem:
      "Avaliar um modelo de Machine Learning apenas pela acurácia geral esconde erros críticos por categoria, como excesso de falsos positivos.",
    solution:
      "Implementei individualmente em Python (TensorFlow/Keras, NumPy, Pandas e Seaborn) as cinco principais métricas de classificação do zero, sem delegar a bibliotecas prontas. Treinei uma rede neural convolucional (CNN) no MNIST e analisei o desempenho por dígito com matriz de confusão visual.",
    result:
      "99,10% de acurácia de validação após 5 épocas, F-Score mínimo de 0,9848 entre os 10 dígitos e diagnóstico detalhado dos falsos positivos por classe.",
    stack: ["Python", "TensorFlow/Keras", "NumPy", "Pandas", "Seaborn"],
    href: repoUrl("ml-metricas-avaliacao-mnist"),
  },
  {
    slug: "classificacao-digitos-mnist-pytorch",
    title: "Classificador de Dígitos Manuscritos em PyTorch",
    tag: "Deep Learning • Treino em CPU",
    category: "Dados & ML",
    problem:
      "Automatizar a leitura de dígitos manuscritos exige dominar todo o ciclo de treinamento de redes neurais sem depender de abstrações caixa-preta.",
    solution:
      "Construí e treinei individualmente uma rede neural MLP do zero em Python com PyTorch, Torchvision, NumPy e Matplotlib sobre 60.000 imagens do MNIST. Implementei carregamento por lotes, retropropagação, controle de memória na inferência e acompanhamento da queda de erro por época.",
    result:
      "95,57% de acurácia em 10.000 imagens de teste (9.557 acertos), com perda caindo de 1,1980 para 0,1501 em 2,38 minutos de treino em CPU.",
    stack: ["Python", "PyTorch", "Torchvision", "NumPy"],
    href: repoUrl("classificacao-digitos-mnist-pytorch"),
  },
  {
    slug: "bootcamp-analise-dados-python",
    title: "Trilha de ETL, Detecção de Anomalias e Assistente com Gemini",
    tag: "Bootcamp Afya/DIO • Dados & ML",
    category: "Dados & ML",
    problem:
      "Pipelines iniciais de dados sofrem com cargas duplicadas, detecção de fraudes enviesada por classes muito desbalanceadas e respostas genéricas de LLMs sem contexto.",
    solution:
      "Desenvolvi quatro módulos progressivos em Python (SQLite, Pandas, Scikit-Learn, SMOTE e Google Gemini), indo de carga ETL idempotente até detecção de anomalias com Random Forest. Apliquei balanceamento SMOTE apenas nos dados de treino (10.000 amostras sintéticas, 2% de anomalias) para evitar vazamento e conectei um assistente ancorado em regras fixas.",
    result:
      "Quatro scripts funcionais entregues no bootcamp com relatório visual gerado no módulo ETL e validação didática em base sintética balanceada.",
    stack: ["Python", "SQLite", "Pandas", "Scikit-Learn", "SMOTE", "Gemini API"],
    href: repoUrl("bootcamp-analise-dados-python"),
  },
  {
    slug: "DIO-step-functions",
    title: "Orquestração Serverless de Pedidos com AWS Step Functions",
    tag: "AWS • Automação Serverless",
    category: "Automação & Cloud",
    problem:
      "Concentrar validações, tratamento de falhas, preparo e notificações de um pedido em um único código dificulta auditoria e atrasa tarefas independentes.",
    solution:
      "Modelei individualmente uma máquina de estados declarativa em AWS Step Functions usando Amazon States Language (JSON) para um desafio prático da DIO. Estruturei desvios imediatos de falha para endereço inválido ou item indisponível e execução simultânea do preparo e da notificação ao cliente.",
    result:
      "Workflow serverless validado nos 3 cenários operacionais (entrega concluída, endereço inválido e item indisponível) com estados simulados no console da AWS.",
    stack: ["AWS Step Functions", "ASL (JSON)", "Serverless"],
    href: repoUrl("DIO-step-functions"),
  },
  {
    slug: "binarizacao-imagem-opencv",
    title: "Pré-Processamento de Imagens para Visão Computacional",
    tag: "Visão Computacional • OpenCV",
    category: "Dados & ML",
    problem:
      "Imagens coloridas com ruído de câmera atrapalham algoritmos de leitura de texto (OCR) e detecção de objetos ao misturar o alvo com o fundo.",
    solution:
      "Construí um pipeline em Python com OpenCV e NumPy convertendo fotos para escala de cinza, reduzindo ruído com filtro Gaussiano e aplicando binarização direta e invertida. Automatizei a geração de um mosaico comparativo 2x2 e documentei uma tabela de ajuste do limiar por iluminação.",
    result:
      "Pipeline executável após o clone com mosaico comparativo gerado e validado no repositório para referência prática em visão computacional.",
    stack: ["Python", "OpenCV", "NumPy"],
    href: repoUrl("binarizacao-imagem-opencv"),
  },
];

export const featuredProjects: ProjectCase[] = allProjects.filter(
  (project) => project.featured
);

export const education: EducationItem[] = [
  {
    period: "Previsão de conclusão: Dez/2028",
    title: "Tecnólogo em Análise e Desenvolvimento de Sistemas",
    school: "FATEC Mococa",
  },
  {
    period: "Concluído em 2025",
    title: "Técnico em Informática para Internet",
    school: "ETEC Prof. Rodolpho José Del Guerra",
  },
];

export const certs: string[] = [
  "CS50's Introduction to Databases with SQL — Harvard University (2026)",
  "AWS: Agentes de IA em Campo — DIO / AWS (18h, 2026)",
  "Bootcamp Santander: Dados com Python e IA — DIO (50h, 2026)",
  "Bootcamp Accenture: Python para Análise e Automação — DIO (55h, 2026)",
  "Bootcamp Afya: Automação de Dados com IA — DIO (51h, 2026)",
  "N8N: Do Zero ao Projeto com IA — UNIP (2026)",
];

export const bootLines: BootLine[] = [
  { prompt: "$", text: "portfólio: rafael paolielo boaro", className: "text-slate-200" },
  { prompt: "", text: "foco: dados, ia aplicada & automação", className: "text-slate-400" },
  { prompt: "", text: "hyperspectral ai • ai4sdgs 2026 .... 82,4% OA", className: "text-emerald-300" },
  { prompt: "", text: "cofresmart • 3º lugar hackathon .... demo ao vivo", className: "text-sky-300" },
  { prompt: "", text: "portal prof. richard • analytics ... em produção", className: "text-emerald-300" },
  { prompt: "", text: "vendas ai • etl & agente fin ....... demo ao vivo", className: "text-sky-300" },
  { prompt: "", text: "edge voice hub • meetup #02 ........ em montagem", className: "text-indigo-300" },
  { prompt: "$", text: "cases visuais prontos para leitura em 10s", className: "text-fuchsia-300" },
];
