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
      "Imagens de satélite captam centenas de faixas de luz diferentes, o que torna difícil identificar cada tipo de plantação sem confundir áreas vizinhas e gerar resultados enganosos.",
    solution:
      "Como líder técnico da equipe Código R, criei um programa que limpa essas imagens de satélite e extrai 245 características de cada área para reconhecer o tipo de plantação. Separei o mapa em blocos geográficos independentes para testar o sistema de forma justa, rodando tudo em um computador comum.",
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
      "Cofres refrigerados de remédios caros registram cada retirada, mas esses dados ficam parados — sem avisar quando um remédio vai vencer, quando comprar mais ou quanto pedir.",
    solution:
      "Como líder técnico, criei um painel que prevê o consumo de cada remédio, avisa a hora certa de repor o estoque (com 95% de segurança contra falta), prioriza os lotes que vencem primeiro e alerta sobre retiradas fora do padrão. Também incluí um assistente que responde dúvidas do gestor usando apenas contas prontas, evitando números inventados.",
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
      "Um professor mandava listas de exercícios uma a uma pelo WhatsApp e não sabia quais livros os alunos mais procuravam.",
    solution:
      "Refiz o site dele do zero, com um painel que mostra o que os alunos mais clicam, respeitando a privacidade, e um assistente que encontra o livro certo sem inventar preço nem título.",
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
      "Planilhas de vendas costumam chegar bagunçadas, com acentos quebrados, linhas repetidas e valores em real e dólar misturados — atrasando relatórios e causando erros nas contas.",
    solution:
      "Criei um sistema que recebe planilhas bagunçadas, limpa e padroniza tudo automaticamente e gera um relatório claro de vendas. Também adicionei o assistente financeiro Fin, que responde perguntas sobre o faturamento usando apenas os cálculos reais da planilha, sem risco de inventar valores.",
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
      "Cadastros mal organizados em sistemas de vendas geram clientes duplicados, apagam o histórico de preços antigos e deixam a busca de pedidos cada vez mais lenta.",
    solution:
      "Concluí os 20 desafios práticos do curso de bancos de dados de Harvard e projetei o banco de dados de uma loja de varejo. Organizei os cadastros para evitar repetições, guardar o histórico real de cada venda e deixar as consultas de clientes e faturamento muito mais rápidas.",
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
      "Assistentes de voz comuns dependem da internet, enviam conversas particulares de saúde e finanças para servidores externos e param de funcionar se a conexão cair.",
    solution:
      "Projetei um assistente físico de voz com telinha própria que funciona 100% dentro de casa, sem precisar de internet nem enviar dados para fora. Defini regras de segurança para assuntos de saúde e um modo que guarda os pedidos mesmo quando o servidor local está desligado.",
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
      "Usar inteligência artificial no dia a dia de trabalho sem regras claras gera entregas irregulares, revisões superficiais e risco de alterar arquivos que não deveriam ser tocados.",
    solution:
      "Organizei 7 assistentes especializados — cada um focado em uma tarefa, como dados, revisão de código, visual e documentação — com permissões separadas para que assistentes de consulta nunca alterem ou apaguem arquivos por engano.",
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
      "Medir um sistema de reconhecimento automático olhando apenas a nota geral de acertos esconde erros graves em casos específicos, como alarmes falsos frequentes.",
    solution:
      "Construí do zero, sem atalhos prontos, cinco formas diferentes de medir acertos e erros de um sistema inteligente. Treinei um reconhecedor de números escritos à mão e mapeei em detalhe onde cada confusão acontecia.",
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
      "Ensinar um computador a ler números escritos à mão exige entender cada etapa do aprendizado do sistema, em vez de apenas apertar um botão sem saber como ele decide.",
    solution:
      "Montei e treinei do zero um reconhecedor de números manuscritos usando 60.000 exemplos, controlando o uso de memória do computador e acompanhando a redução dos erros a cada rodada de treino.",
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
      "Sistemas iniciais de análise costumam carregar dados repetidos, falham ao achar fraudes raras no meio de milhares de registros normais e geram respostas soltas quando usam IA sem regras.",
    solution:
      "Criei quatro ferramentas práticas: um carregador que evita duplicar dados, um detector de casos suspeitos treinado com cuidado para lidar com eventos raros (10.000 exemplos, 2% de casos fora do padrão) e um assistente guiado por regras fixas.",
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
      "Juntar validação de endereço, checagem de estoque, preparo e aviso ao cliente num único processo embolado dificulta descobrir onde um pedido travou e atrasa etapas que poderiam rodar juntas.",
    solution:
      "Desenhei um fluxo automático na nuvem que separa cada passo do pedido: se o endereço estiver errado ou faltar produto, ele interrompe na hora; se estiver tudo certo, o preparo e o aviso ao cliente acontecem ao mesmo tempo.",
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
      "Fotos tiradas com câmera comum têm sombras, cores e ruídos que confundem programas feitos para ler textos ou identificar objetos na imagem.",
    solution:
      "Criei um preparador automático de imagens que limpa o ruído visual e separa o objeto principal do fundo em preto e branco, gerando uma grade comparativa para facilitar o ajuste conforme a luz do ambiente.",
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
  { prompt: "01", text: "Monitoramento agrícola por satélite — 82,4% de acurácia", className: "text-[#2B2620]" },
  { prompt: "02", text: "CofreSmart — 3º lugar no Hackathon Connect 7.0", className: "text-[#2B2620]" },
  { prompt: "03", text: "Portal Prof. Richard — em produção (98,2% em 57 cenários)", className: "text-[#2B2620]" },
  { prompt: "04", text: "Vendas AI — planilhas limpas e analista financeiro ao vivo", className: "text-[#2B2620]" },
  { prompt: "05", text: "Harvard CS50 SQL — 100% das 20 entregas aprovadas", className: "text-[#524A42]" },
];
