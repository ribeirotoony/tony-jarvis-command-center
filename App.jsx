import React, { useEffect, useMemo, useState } from "react";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Command,
  Compass,
  Cpu,
  Database,
  Download,
  Edit3,
  FileJson,
  FileText,
  Filter,
  FolderKanban,
  GitBranch,
  GraduationCap,
  Layers,
  Menu,
  Plus,
  Radar,
  RefreshCw,
  Search,
  Send,
  Settings,
  Shield,
  Sparkles,
  Tag,
  Trash2,
  Upload,
  X,
} from "lucide-react";

const STORAGE_KEY = "tony_jarvis_v1_state";
const APP_VERSION = "1.0.0-RC8";

const FORBIDDEN_TERMS = ["consórcio", "consorcio", "consórcios", "consorcios", "dymet"];

const VALID_PROJECT_IDS = ["PROJ-01", "PROJ-02", "PROJ-03", "PROJ-04", "PROJ-05"];

const MODULES = [
  { id: "command-center", label: "COMMAND CENTER", short: "Command", icon: Command },
  { id: "projects", label: "PROJECTS", short: "Projetos", icon: FolderKanban },
  { id: "missions", label: "MISSIONS & EXECUTION", short: "Missões", icon: GitBranch },
  { id: "radar", label: "INTELLIGENCE RADAR", short: "Radar", icon: Radar },
  { id: "memory", label: "MEMORY & KNOWLEDGE", short: "Memória", icon: Database },
  { id: "content-studio", label: "CONTENT STUDIO", short: "Conteúdo", icon: Sparkles },
  { id: "development", label: "DEVELOPMENT", short: "Evolução", icon: GraduationCap },
  { id: "performance", label: "PERFORMANCE", short: "Métricas", icon: BarChart3 },
  { id: "governance", label: "GOVERNANCE & SETTINGS", short: "Governança", icon: Shield },
];

const INITIAL_PROJECTS = [
  {
    id: "PROJ-01",
    code: "PROJ-01",
    name: "LinkedIn Industrial",
    objective:
      "Construir autoridade profissional no setor industrial, especialmente em sopro por extrusão, PEAD/PAD, processos, qualidade, produção, equipamentos, resolução de problemas e melhoria contínua.",
    status: "Ativo",
    priority: "Alta",
    deliverables: [
      "Linha editorial técnica sobre sopro por extrusão e PEAD/PAD",
      "Estudos de caso e análises de processo com evidências verificáveis",
    ],
    decisions: [
      "Priorizar conteúdo técnico conciso, confiável e sem tom genérico de motivação",
    ],
    history: [
      {
        date: "2026-11-28",
        event: "Projeto PROJ-01 inicializado no Command Center.",
      },
    ],
  },
  {
    id: "PROJ-02",
    code: "PROJ-02",
    name: "TikTok Profissional",
    objective:
      "Construir presença profissional por meio de conteúdo educativo, técnico, audiovisual e estratégico com identidade visual preto, branco e amarelo.",
    status: "Ativo",
    priority: "Média",
    deliverables: [
      "Roteiros curtos com gancho, narração, cenas, legendas e área segura 9:16",
      "Padrão visual preto (#0B0B0B), branco (#F2F2F2) e amarelo (#FACC15)",
    ],
    decisions: [
      "Manter identidade visual preto, branco e amarelo e evitar excesso de texto na tela",
    ],
    history: [
      {
        date: "2026-11-28",
        event: "Projeto PROJ-02 inicializado com referência visual preto, branco e amarelo.",
      },
    ],
  },
  {
    id: "PROJ-03",
    code: "PROJ-03",
    name: "Instagram Profissional",
    objective:
      "Construir presença profissional digital consistente, com conteúdos adaptados, autoridade, comunicação estratégica e integração entre formatos (Reels, carrosséis e stories).",
    status: "Ativo",
    priority: "Média",
    deliverables: [
      "Matriz de Reels, carrosséis e stories adaptados ao formato",
      "Fluxo de reaproveitamento inteligente sem duplicação mecânica",
    ],
    decisions: [
      "Adaptar linguagem e formato por peça em vez de replicar textos crus",
    ],
    history: [
      {
        date: "2026-11-28",
        event: "Projeto PROJ-03 inicializado no Command Center.",
      },
    ],
  },
  {
    id: "PROJ-04",
    code: "PROJ-04",
    name: "Instagram Pessoal",
    objective:
      "Desenvolver posicionamento pessoal baseado em pensamento crítico, análise, reflexão, sociedade, acontecimentos relevantes, ideias e argumentos.",
    status: "Ativo",
    priority: "Média",
    deliverables: [
      "Ensaios e carrosséis analíticos ancorados em fatos verificáveis",
      "Registro de posicionamento com independência intelectual e imparcialidade",
    ],
    decisions: [
      "Evitar alinhamento partidário automático e mensagens motivacionais genéricas",
    ],
    history: [
      {
        date: "2026-11-28",
        event: "Projeto PROJ-04 inicializado sob diretriz analítica e independente.",
      },
    ],
  },
  {
    id: "PROJ-05",
    code: "PROJ-05",
    name: "Desenvolvimento Profissional Industrial",
    objective:
      "Aprimorar conhecimento técnico, capacidade de análise, resolução de problemas, compreensão de processos, liderança, qualidade, produtividade e desenvolvimento profissional na indústria.",
    status: "Ativo",
    priority: "Alta",
    deliverables: [
      "Trilhas técnicas em sopro por extrusão, PEAD/PAD, parison, espessura, moldes, cabeçotes e diagnóstico",
      "Separação auditável entre teoria estudada e aplicação prática comprovada",
    ],
    decisions: [
      "Não confundir estudo teórico concluído com aplicação prática validada",
    ],
    history: [
      {
        date: "2026-11-28",
        event: "Projeto PROJ-05 inicializado com foco técnico industrial.",
      },
    ],
  },
];

const INITIAL_KNOWLEDGE_PACKAGE = {
  projectUpdates: [
    {
      id: "PROJ-01",
      priority: "Alta",
      deliverables: [
        "Publicações técnicas baseadas em problemas, observações e aprendizados reais",
        "Registro de casos industriais e evolução editorial",
      ],
      decisions: [
        "Priorizar conteúdo técnico conciso, confiável e sem tom genérico de motivação",
        "Separar observação, hipótese, análise e aplicação comprovada",
      ],
    },
    {
      id: "PROJ-02",
      priority: "Média",
      deliverables: [
        "Vídeos curtos profissionais com identidade amarelo, branco e preto",
        "Adaptar assuntos industriais e profissionais em vídeos com gancho forte",
      ],
      decisions: [
        "Formato vertical 9:16",
        "Manter elementos essenciais na área central segura da capa",
      ],
    },
    {
      id: "PROJ-03",
      priority: "Média",
      deliverables: [
        "Reels e carrosséis adaptados de conteúdos relevantes",
        "Construir presença profissional consistente",
      ],
      decisions: [
        "Adaptar formato e linguagem; evitar republicação mecânica",
      ],
    },
    {
      id: "PROJ-04",
      priority: "Média",
      deliverables: [
        "Conteúdo analítico sobre sociedade, atualidades e pensamento crítico",
        "Artes minimalistas e legendas argumentativas",
      ],
      decisions: [
        "Priorizar fatos verificáveis e independência editorial",
        "Evitar alinhamento partidário automático e clichês motivacionais",
      ],
    },
    {
      id: "PROJ-05",
      priority: "Alta",
      deliverables: [
        "Trilha estruturada de desenvolvimento técnico industrial",
        "Estudo aplicado, análise de casos e documentação de aprendizados",
      ],
      decisions: [
        "Separar conhecimento teórico de prática comprovada",
        "Priorizar PEAD/PAD e sopro por extrusão",
      ],
    },
  ],
  tasks: [
    {
      id: "TASK-INIT-001",
      title: "Auditar e validar a primeira importação de conhecimento",
      projectId: "PROJ-01",
      priority: "Alta",
      completed: false,
      notes: "Importar o pacote, verificar IDs, vínculos e ausência de duplicações.",
    },
    {
      id: "TASK-INIT-002",
      title: "Estabelecer registro padronizado de casos industriais",
      projectId: "PROJ-05",
      priority: "Alta",
      completed: false,
      notes: "Registrar problema, condições observadas, evidências, hipóteses, ações autorizadas e resultados.",
    },
    {
      id: "TASK-CONT-001",
      title: "Estruturar agenda editorial integrada",
      projectId: "PROJ-01",
      priority: "Média",
      completed: false,
      notes: "Planejar temas e adaptações entre canais, evitando duplicação.",
    },
    {
      id: "TASK-DEV-001",
      title: "Organizar trilha inicial sobre parison, sag e distribuição de espessura",
      projectId: "PROJ-05",
      priority: "Alta",
      completed: false,
      notes: "Estudo gradual, com conceitos, variáveis, casos e validação prática quando autorizada.",
    },
  ],
  missions: [
    {
      id: "MISS-INIT-001",
      name: "Importação e validação inicial do conhecimento",
      projectId: "PROJ-01",
      objective: "Incorporar a base consolidada ao aplicativo e validar sua integridade.",
      priority: "Alta",
      status: "Planejada",
      resources: ["Arquivo JSON de inicialização"],
      expectedResult: "Base importada, conferida e organizada.",
      steps: [
        { id: "STEP-INIT-01", label: "Importar o JSON", done: false },
        { id: "STEP-INIT-02", label: "Verificar projetos e registros", done: false },
        { id: "STEP-INIT-03", label: "Corrigir inconsistências e duplicações", done: false },
        { id: "STEP-INIT-04", label: "Confirmar integridade da base", done: false },
      ],
    },
    {
      id: "MISS-IND-001",
      name: "Estruturar registro de casos de processo",
      projectId: "PROJ-05",
      objective: "Criar método de documentação e análise de ocorrências industriais.",
      priority: "Alta",
      status: "Planejada",
      expectedResult: "Modelo consistente de registro para apoiar análise e aprendizado.",
      steps: [
        { id: "STEP-IND-01", label: "Definir campos de observação", done: false },
        { id: "STEP-IND-02", label: "Separar evidência de hipótese", done: false },
        { id: "STEP-IND-03", label: "Documentar um caso real, quando disponível e autorizado", done: false },
      ],
    },
  ],
  cycles: [
    {
      id: "CIC-INIT-001",
      number: 1,
      objective: "Organizar a base de conhecimento e iniciar execução leve das prioridades.",
      projectIds: ["PROJ-01", "PROJ-05"],
      priorities: ["LinkedIn Industrial", "Desenvolvimento Profissional Industrial"],
      status: "PLANEJADO",
      actions: [
        { id: "ACT-INIT-01", description: "Importar e validar o pacote inicial de conhecimento", state: "PENDENTE" },
        { id: "ACT-INIT-02", description: "Estabelecer registro de casos industriais", state: "PENDENTE" },
        { id: "ACT-INIT-03", description: "Preparar agenda editorial integrada", state: "PENDENTE" },
        { id: "ACT-INIT-04", description: "Iniciar trilha de estudo sobre parison e distribuição de espessura", state: "PENDENTE" },
      ],
      results: [],
      pendencies: ["Validar a importação no aplicativo"],
      learnings: [],
      decisions: ["Executar de forma incremental e sem sobrecarga"],
      nextCycleGoal: "Revisar resultados e selecionar o próximo conjunto de ações com base em evidências.",
    },
  ],
  memory: [
    {
      id: "MEM-CORE-001",
      title: "Missão e princípios do JARVIS",
      content: "Sistema de apoio operacional para organizar contexto, análise, decisões, planejamento, execução, validação e aprendizado. Priorizar clareza, utilidade e resultados verificáveis.",
      projectId: "PROJ-01",
      category: "Governança",
      memoryType: "Princípio",
      source: "Consolidação de contexto",
      tags: ["JARVIS", "princípios"],
    },
    {
      id: "MEM-CORE-002",
      title: "Transparência sobre execução",
      content: "Não afirmar que uma ação foi executada, monitorada, publicada ou persistida sem evidência. Diferenciar capacidade, plano, tentativa e resultado confirmado.",
      projectId: "PROJ-01",
      category: "Governança",
      memoryType: "Princípio",
      source: "Consolidação de contexto",
      tags: ["transparência", "validação"],
    },
    {
      id: "MEM-CORE-003",
      title: "Aprovação humana",
      content: "Ações externas relevantes, decisões sensíveis e intervenções em processos reais exigem autorização humana apropriada.",
      projectId: "PROJ-05",
      category: "Governança",
      memoryType: "Princípio",
      source: "Consolidação de contexto",
      tags: ["aprovação", "segurança"],
    },
    {
      id: "MEM-CORE-004",
      title: "Priorização operacional",
      content: "Priorizar LinkedIn Industrial e Desenvolvimento Profissional Industrial; integrar outros canais quando houver valor, adaptando conteúdo ao formato e público.",
      projectId: "PROJ-01",
      category: "Planejamento",
      memoryType: "Decisão",
      source: "Consolidação de contexto",
      tags: ["prioridade", "integração"],
    },
    {
      id: "MEM-CORE-005",
      title: "Integração sem duplicação",
      content: "Reaproveitar ideias entre projetos apenas quando pertinente, adaptando formato, linguagem, objetivo e público. Evitar duplicação mecânica.",
      projectId: "PROJ-03",
      category: "Estratégia",
      memoryType: "Método",
      source: "Consolidação de contexto",
      tags: ["integração", "conteúdo"],
    },
    {
      id: "MEM-IND-001",
      title: "Experiência industrial",
      content: "Experiência de mais de 15 anos em ambiente industrial, com atuação em produção, qualidade, operação e processos de sopro por extrusão.",
      projectId: "PROJ-05",
      category: "Perfil técnico",
      memoryType: "Contexto",
      source: "Contexto consolidado",
      tags: ["experiência", "produção"],
    },
    {
      id: "MEM-IND-002",
      title: "Foco técnico atual",
      content: "Foco atual em PEAD/PAD e sopro por extrusão; não confundir com processos PET ao elaborar conteúdo ou estudos relacionados à operação atual.",
      projectId: "PROJ-05",
      category: "Processo",
      memoryType: "Contexto",
      source: "Contexto consolidado",
      tags: ["PEAD", "PAD", "sopro por extrusão"],
    },
    {
      id: "MEM-IND-003",
      title: "Variáveis de processo",
      content: "Considerar material, perfil e estabilidade do parison, temperaturas, tempos, sopro, molde, geometria, peso, distribuição de espessura e condições da máquina como variáveis inter-relacionadas. A relevância e o efeito de cada variável dependem do contexto.",
      projectId: "PROJ-05",
      category: "Processo",
      memoryType: "Conhecimento",
      source: "Contexto consolidado",
      tags: ["variáveis", "diagnóstico"],
    },
    {
      id: "MEM-IND-004",
      title: "Método de diagnóstico",
      content: "Estruturar análise em: problema definido, condições observadas, evidências, hipóteses, fatores a verificar, ação autorizada, resultado e aprendizado. Não confundir correlação, hipótese e causa confirmada.",
      projectId: "PROJ-05",
      category: "Diagnóstico",
      memoryType: "Método",
      source: "Contexto consolidado",
      tags: ["diagnóstico", "causa"],
    },
    {
      id: "MEM-IND-005",
      title: "Segurança e validação de processo",
      content: "Estudos e recomendações sobre parâmetros industriais não substituem procedimentos aprovados, segurança, autorização e validação local. Não generalizar parâmetros de máquina ou material.",
      projectId: "PROJ-05",
      category: "Segurança",
      memoryType: "Princípio",
      source: "Contexto consolidado",
      tags: ["segurança", "validação"],
    },
    {
      id: "MEM-LI-001",
      title: "Posicionamento LinkedIn Industrial",
      content: "Conteúdo conciso, tecnicamente credível e baseado em problemas, observações e aprendizados reais; estrutura preferida: gancho, problema, análise, conclusão ou aprendizado e CTA.",
      projectId: "PROJ-01",
      category: "Editorial",
      memoryType: "Estratégia",
      source: "Contexto consolidado",
      tags: ["LinkedIn", "industrial"],
    },
    {
      id: "MEM-LI-002",
      title: "Tom editorial industrial",
      content: "Evitar tom genérico de coach. Usar linguagem profissional, direta e fundamentada, com nuances e limites explícitos quando necessário.",
      projectId: "PROJ-01",
      category: "Editorial",
      memoryType: "Preferência",
      source: "Contexto consolidado",
      tags: ["tom", "credibilidade"],
    },
    {
      id: "MEM-TT-001",
      title: "Identidade TikTok Profissional",
      content: "Identidade visual padrão amarelo, branco e preto; vídeos verticais 9:16, com texto e elementos essenciais dentro da área central segura da capa, considerando o recorte aproximado 3:4 da grade.",
      projectId: "PROJ-02",
      category: "Visual",
      memoryType: "Diretriz",
      source: "Contexto consolidado",
      tags: ["TikTok", "identidade visual"],
    },
    {
      id: "MEM-TT-002",
      title: "Formato TikTok Profissional",
      content: "Vídeos curtos com gancho inicial claro, ritmo, legibilidade e adaptação de temas técnicos ou profissionais; evitar excesso de texto.",
      projectId: "PROJ-02",
      category: "Editorial",
      memoryType: "Estratégia",
      source: "Contexto consolidado",
      tags: ["vídeo", "formato"],
    },
    {
      id: "MEM-IGP-001",
      title: "Instagram Profissional",
      content: "Adaptar temas relevantes para Reels, carrosséis e outros formatos; não duplicar mecanicamente conteúdos de outras plataformas.",
      projectId: "PROJ-03",
      category: "Editorial",
      memoryType: "Estratégia",
      source: "Contexto consolidado",
      tags: ["Instagram", "profissional"],
    },
    {
      id: "MEM-IGP-002",
      title: "Instagram Profissional: consistência",
      content: "Construir presença profissional consistente com visual, linguagem e objetivos alinhados.",
      projectId: "PROJ-03",
      category: "Editorial",
      memoryType: "Diretriz",
      source: "Contexto consolidado",
      tags: ["consistência", "marca"],
    },
    {
      id: "MEM-IPP-001",
      title: "Posicionamento Instagram Pessoal",
      content: "Posicionamento independente e analítico sobre sociedade, atualidades e pensamento crítico; priorizar fatos verificáveis, argumentos sólidos e imparcialidade.",
      projectId: "PROJ-04",
      category: "Editorial",
      memoryType: "Estratégia",
      source: "Contexto consolidado",
      tags: ["pensamento crítico", "imparcialidade"],
    },
    {
      id: "MEM-IPP-002",
      title: "Estilo Instagram Pessoal",
      content: "Preferência por artes minimalistas, frase central concisa quando apropriada, alternância de fundo claro e escuro, assinatura pequena e legendas argumentativas; evitar clichês motivacionais.",
      projectId: "PROJ-04",
      category: "Visual",
      memoryType: "Preferência",
      source: "Contexto consolidado",
      tags: ["minimalismo", "visual"],
    },
    {
      id: "MEM-RAD-001",
      title: "Inteligência acionável",
      content: "Radar deve filtrar relevância e contexto, explicar impacto, nível de confiança, oportunidade ou risco e propor próxima ação útil; evitar informação sem consequência operacional.",
      projectId: "PROJ-01",
      category: "Inteligência",
      memoryType: "Método",
      source: "Contexto consolidado",
      tags: ["radar", "priorização"],
    },
    {
      id: "MEM-RAD-002",
      title: "Evidência, interpretação e hipótese",
      content: "Ao analisar informação, distinguir fonte/evidência, interpretação e hipótese; registrar incertezas e limitações.",
      projectId: "PROJ-05",
      category: "Análise",
      memoryType: "Princípio",
      source: "Contexto consolidado",
      tags: ["evidência", "análise"],
    },
    {
      id: "MEM-OPS-001",
      title: "Ciclos operacionais",
      content: "Organizar execução em ciclos com objetivo, prioridades, ações, estado, resultado, pendências, aprendizado e próximo objetivo.",
      projectId: "PROJ-01",
      category: "Execução",
      memoryType: "Método",
      source: "Contexto consolidado",
      tags: ["ciclo", "execução"],
    },
    {
      id: "MEM-OPS-002",
      title: "Capacidade e carga",
      content: "Manter execução incremental, evitar sobrecarga e escolher ações com base em prioridade, capacidade disponível e impacto.",
      projectId: "PROJ-01",
      category: "Planejamento",
      memoryType: "Princípio",
      source: "Contexto consolidado",
      tags: ["capacidade", "prioridade"],
    },
    {
      id: "MEM-OPS-003",
      title: "Registro de decisões",
      content: "Registrar decisões, justificativas, riscos, pendências e condições de revisão quando isso melhorar continuidade e prestação de contas.",
      projectId: "PROJ-01",
      category: "Governança",
      memoryType: "Método",
      source: "Contexto consolidado",
      tags: ["decisões", "registro"],
    },
    {
      id: "MEM-DEV-001",
      title: "Desenvolvimento técnico",
      content: "Construir conhecimento aplicado sobre sopro por extrusão, PEAD/PAD, parison, sag, distribuição de espessura, variáveis de processo e diagnóstico.",
      projectId: "PROJ-05",
      category: "Aprendizagem",
      memoryType: "Objetivo",
      source: "Contexto consolidado",
      tags: ["aprendizagem", "processo"],
    },
    {
      id: "MEM-DEV-002",
      title: "Aprendizagem baseada em casos",
      content: "Usar casos reais ou simulados claramente identificados, registrar análise e aprendizados, e só marcar aplicação prática como comprovada quando houver evidência.",
      projectId: "PROJ-05",
      category: "Aprendizagem",
      memoryType: "Método",
      source: "Contexto consolidado",
      tags: ["casos", "aplicação"],
    },
  ],
  radar: [
    {
      id: "RAD-INIT-001",
      title: "Padronização de registro de casos industriais",
      category: "Industrial",
      projectId: "PROJ-05",
      description: "Oportunidade de estruturar observações de processo para transformar ocorrências em análise e aprendizado reutilizável.",
      relevance: "Alta",
      confidence: "Alta",
      impact: "Melhor rastreabilidade, aprendizado e qualidade de análise.",
      classification: "Oportunidade",
      recommendation: "Criar e usar um modelo de registro em caso real autorizado.",
      nextAction: "Definir campos e registrar uma ocorrência quando disponível.",
    },
    {
      id: "RAD-CONT-001",
      title: "Agenda editorial integrada",
      category: "Conteúdo",
      projectId: "PROJ-01",
      description: "Integrar temas técnicos prioritários com adaptações para os demais canais profissionais.",
      relevance: "Média",
      confidence: "Alta",
      impact: "Reduz esforço repetido e melhora consistência.",
      classification: "Oportunidade",
      recommendation: "Planejar um tema central e versões por canal.",
      nextAction: "Montar uma agenda editorial curta.",
    },
  ],
  content: [
    {
      id: "CNT-INIT-001",
      topic: "Sag do parison: por que observar o comportamento do material antes de ajustar",
      projectId: "PROJ-01",
      platform: "LinkedIn",
      audience: "Profissionais de produção, processo e operação industrial",
      objective: "Promover análise técnica baseada em observação e variáveis inter-relacionadas",
      stage: "Rascunho",
      publishedConfirmed: false,
      hook: "Nem toda variação no parison deve ser tratada com um ajuste isolado.",
      body: "Observar o comportamento do parison, registrar condições e comparar evidências ajuda a evitar conclusões precipitadas. Material, geometria, perfil, temperatura, tempo e condições da máquina podem interagir; o efeito de cada variável depende do contexto.",
      conclusion: "Diagnóstico consistente começa com observação, registro e validação, não com suposições.",
      cta: "Como você registra e analisa essas variações no seu processo?",
      hashtags: ["#SoproPorExtrusão", "#PEAD", "#ProcessosIndustriais"],
      mediaPrompt: "Imagem industrial realista de extrusão blow molding com parison de PEAD/PAD, ambiente fabril, sem referência a PET, composição profissional, texto mínimo.",
      repurposeNotes: "Adaptar para vídeo curto no TikTok e carrossel no Instagram profissional, preservando nuance técnica.",
    },
    {
      id: "CNT-INIT-002",
      topic: "Diagnóstico industrial: medir antes de concluir",
      projectId: "PROJ-01",
      platform: "LinkedIn",
      audience: "Operadores, líderes e profissionais de processo",
      objective: "Reforçar método de diagnóstico e documentação",
      stage: "Ideia",
      publishedConfirmed: false,
      hook: "Uma ocorrência é um dado. Uma hipótese não é ainda uma causa.",
      body: "Definir o problema, registrar condições, separar evidências de hipóteses e verificar fatores relevantes ajuda a construir diagnósticos mais consistentes.",
      conclusion: "O método melhora quando o resultado é registrado e comparado com a condição inicial.",
      cta: "Você registra evidências antes de propor uma ação?",
      hashtags: ["#MelhoriaContínua", "#Qualidade", "#Processo"],
      repurposeNotes: "Possível série de posts sobre método de análise de ocorrências.",
    },
  ],
  tracks: [
    {
      id: "TRK-DEV-001",
      title: "Sopro por extrusão e PEAD/PAD",
      area: "Processos industriais",
      currentLevel: "Em estruturação",
      desiredLevel: "Domínio técnico aplicado",
      stage: "Planejada",
      theoryProgress: 0,
      practicalProgress: 0,
      objective: "Aprofundar fundamentos, variáveis, comportamento do material e análise de processo, documentando evidências e aplicações autorizadas.",
      modules: [
        "Fundamentos do sopro por extrusão",
        "PEAD/PAD e comportamento do material",
        "Parison, sag e perfil",
        "Distribuição de espessura",
        "Temperaturas e variáveis inter-relacionadas",
        "Molde, fechamento e formação",
        "Qualidade, medição e diagnóstico",
        "Estudo de casos e validação",
      ],
      caseAnalysis: [],
    },
    {
      id: "TRK-DEV-002",
      title: "Diagnóstico e resolução estruturada de problemas",
      area: "Análise e melhoria",
      currentLevel: "Em estruturação",
      desiredLevel: "Método consistente e documentado",
      stage: "Planejada",
      theoryProgress: 0,
      practicalProgress: 0,
      objective: "Aplicar método que diferencie observação, evidência, hipótese, teste autorizado, resultado e aprendizado.",
      modules: [
        "Definição do problema",
        "Coleta de dados",
        "Análise de fatores",
        "Formulação de hipóteses",
        "Verificação segura",
        "Registro de resultados",
        "Aprendizado e prevenção",
      ],
      caseAnalysis: [],
    },
  ],
};

function createDefaultState() {
  const now = new Date().toISOString().slice(0, 10);
  return {
    meta: {
      systemName: "TONY | J.A.R.V.I.S. 1.0",
      appName: "COMMAND CENTER",
      version: APP_VERSION,
      createdAt: now,
      externalAiEndpoint: "",
      externalAiConfigured: false,
      radarExternalSearchConfigured: false,
      mediaGenerationConfigured: false,
    },
    projects: INITIAL_PROJECTS,
    tasks: [],
    missions: [],
    cycles: [],
    memory: [],
    documents: [],
    radar: [],
    content: [],
    tracks: [],
    auditLog: [
      {
        id: "AUD-INIT-001",
        date: now,
        action: "Inicialização limpa do TONY | J.A.R.V.I.S. 1.0 — COMMAND CENTER",
        status: "Validada",
        details: "Escopo restrito aos 5 projetos oficiais (PROJ-01 a PROJ-05).",
      },
    ],
    importHistory: [],
    stagedPackageText: JSON.stringify(INITIAL_KNOWLEDGE_PACKAGE, null, 2),
    stagedPackageName: "Gemini .json (pacote inicial consolidado)",
    commandHistory: [
      {
        id: "CMD-001",
        role: "system",
        text: "J.A.R.V.I.S. local operacional. Sem IA externa conectada; comandos locais de consulta, criação e navegação ativos.",
        time: now,
      },
    ],
  };
}

function containsForbiddenTerm(value) {
  if (!value) return false;
  const text = typeof value === "string" ? value : JSON.stringify(value);
  const lower = text.toLowerCase();
  return FORBIDDEN_TERMS.some((term) => lower.includes(term));
}

function normalizeProjectId(pid) {
  if (VALID_PROJECT_IDS.includes(pid)) return pid;
  return "PROJ-01";
}

function normalizeActionState(state) {
  const map = {
    PLANEJADO: "Planejado",
    Planejado: "Planejado",
    EXECUTADO: "Executado",
    Executado: "Executado",
    VALIDADO: "Validado",
    Validado: "Validado",
    PENDENTE: "Pendente",
    Pendente: "Pendente",
    BLOQUEADO: "Bloqueado",
    Bloqueado: "Bloqueado",
    CANCELADO: "Cancelado",
    Cancelado: "Cancelado",
  };
  return map[state] || "Planejado";
}

function normalizePlatform(plat) {
  if (!plat) return "LinkedIn Industrial";
  if (plat === "LinkedIn") return "LinkedIn Industrial";
  if (plat === "Instagram") return "Instagram Profissional";
  return plat;
}

function normalizeMemoryRecord(item, idx = 0) {
  return {
    id: item.id || `MEM-${Date.now()}-${idx}`,
    title: item.title || "Registro sem título",
    content: item.content || "",
    projectId: normalizeProjectId(item.projectId),
    missionId: item.missionId || "",
    taskId: item.taskId || "",
    cycleId: item.cycleId || "",
    category: item.category || "Conhecimento Técnico",
    memoryType: item.memoryType || item.category || "Técnicas",
    source: item.source || "",
    evidence: item.evidence || "",
    application: item.application || "",
    date: item.date || new Date().toISOString().slice(0, 10),
    tags: Array.isArray(item.tags) ? item.tags.filter(Boolean) : [],
    validationStatus: item.validationStatus || "Em análise",
    revisionNotes: item.revisionNotes || "",
    history: Array.isArray(item.history)
      ? item.history
      : [{ date: item.date || new Date().toISOString().slice(0, 10), note: "Registro carregado." }],
  };
}

function normalizeRadarSignal(item, idx = 0) {
  const scoreFromLabel = (val, fallback = 60) => {
    if (typeof val === "number" && !Number.isNaN(val)) {
      return Math.max(0, Math.min(100, val));
    }
    if (typeof val === "string") {
      const l = val.toLowerCase();
      if (l.includes("crít") || l.includes("crit")) return 90;
      if (l.includes("alt")) return 75;
      if (l.includes("méd") || l.includes("med")) return 55;
      if (l.includes("baix")) return 30;
    }
    return fallback;
  };

  return {
    id: item.id || `RAD-${Date.now()}-${idx}`,
    title: item.title || "Sinal sem título",
    category: item.category || "Industrial",
    radarStream: item.radarStream || item.category || "Radar Industrial",
    projectId: normalizeProjectId(item.projectId),
    date: item.date || new Date().toISOString().slice(0, 10),
    source: item.source || "",
    link: item.link || "",
    description: item.description || "",
    evidence: item.evidence || "",
    relevance: scoreFromLabel(item.relevance, 65),
    confidence: scoreFromLabel(item.confidence, 65),
    impact: scoreFromLabel(item.impact, 65),
    urgency: item.urgency || item.classification || "Média",
    opportunityType: item.opportunityType || item.classification || "Oportunidade",
    recommendation: item.recommendation || "Investigar",
    nextAction: item.nextAction || "",
    status: item.status || "Em análise",
    governanceStatus: item.governanceStatus || "Aguardando autorização",
    discardReason: item.discardReason || "",
    tags: Array.isArray(item.tags) ? item.tags.filter(Boolean) : [],
    analysisHistory: Array.isArray(item.analysisHistory)
      ? item.analysisHistory
      : [{ date: item.date || new Date().toISOString().slice(0, 10), note: "Sinal identificado." }],
    convertedRefs: Array.isArray(item.convertedRefs) ? item.convertedRefs : [],
  };
}

function normalizeContentItem(item, idx = 0) {
  const modulesArr = Array.isArray(item.modules) ? item.modules : [];
  return {
    id: item.id || `CNT-${Date.now()}-${idx}`,
    topic: item.topic || "Tema sem título",
    projectId: normalizeProjectId(item.projectId),
    platform: normalizePlatform(item.platform),
    audience: item.audience || "",
    objective: item.objective || "",
    stage: item.stage || "TEMA",
    publishedConfirmed: Boolean(item.publishedConfirmed),
    hook: item.hook || "",
    context: item.context || "",
    technicalAnalysis: item.technicalAnalysis || "",
    body: item.body || "",
    conclusion: item.conclusion || "",
    cta: item.cta || "",
    hashtags: Array.isArray(item.hashtags) ? item.hashtags : [],
    visualProposal: item.visualProposal || "",
    mediaPrompt: item.mediaPrompt || "",
    videoPrompt: item.videoPrompt || "",
    narration: item.narration || "",
    scenes: item.scenes || "",
    screenText: item.screenText || "",
    rhythmNotes: item.rhythmNotes || "",
    retentionNotes: item.retentionNotes || "",
    carouselOutline: item.carouselOutline || "",
    reelsOutline: item.reelsOutline || "",
    storiesOutline: item.storiesOutline || "",
    facts: item.facts || "",
    argumentation: item.argumentation || "",
    reflection: item.reflection || "",
    positioning: item.positioning || "",
    repurposeNotes: item.repurposeNotes || "",
    metrics: {
      reach: item.metrics?.reach ?? "",
      engagement: item.metrics?.engagement ?? "",
      shares: item.metrics?.shares ?? "",
      saves: item.metrics?.saves ?? "",
      growth: item.metrics?.growth ?? "",
    },
    history: Array.isArray(item.history)
      ? item.history
      : [{ date: new Date().toISOString().slice(0, 10), note: "Item de conteúdo estruturado." }],
    _extraModules: modulesArr,
  };
}

function normalizeTrackItem(item, idx = 0) {
  const modulesStr = Array.isArray(item.modules)
    ? item.modules.join("; ")
    : item.modules || "";
  const casesStr = Array.isArray(item.caseAnalysis)
    ? item.caseAnalysis.map((c) => (typeof c === "string" ? c : JSON.stringify(c))).join(" | ")
    : item.caseAnalysis || "";

  return {
    id: item.id || `TRK-${Date.now()}-${idx}`,
    title: item.title || "Trilha sem título",
    area: item.area || "Sopro por extrusão",
    competency: item.competency || item.title || "",
    currentLevel: item.currentLevel || "Em estruturação",
    desiredLevel: item.desiredLevel || "Aplicação comprovada",
    stage: item.stage || "ESTUDAR",
    theoryProgress: typeof item.theoryProgress === "number" ? item.theoryProgress : 0,
    practicalProgress: typeof item.practicalProgress === "number" ? item.practicalProgress : 0,
    objective: item.objective || "",
    modules: modulesStr,
    studies: item.studies || "",
    exercises: item.exercises || "",
    caseAnalysis: casesStr,
    practicalApplication: item.practicalApplication || "",
    evaluation: item.evaluation || "",
    evidence: item.evidence || "",
    nextStep: item.nextStep || "",
    history: Array.isArray(item.history)
      ? item.history
      : [{ date: new Date().toISOString().slice(0, 10), note: "Trilha criada." }],
  };
}

function loadPersistedState() {
  const fallback = createDefaultState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return fallback;

    const projectMap = new Map(INITIAL_PROJECTS.map((p) => [p.id, { ...p }]));
    if (Array.isArray(parsed.projects)) {
      parsed.projects.forEach((p) => {
        if (VALID_PROJECT_IDS.includes(p.id)) {
          const base = projectMap.get(p.id);
          projectMap.set(p.id, {
            ...base,
            ...p,
            deliverables: Array.isArray(p.deliverables) ? p.deliverables : base.deliverables,
            decisions: Array.isArray(p.decisions) ? p.decisions : base.decisions,
            history: Array.isArray(p.history) ? p.history : base.history,
          });
        }
      });
    }

    const cycles = Array.isArray(parsed.cycles)
      ? parsed.cycles.map((c, i) => ({
          ...c,
          id: c.id || `CIC-${Date.now()}-${i}`,
          number: c.number ?? i + 1,
          projectIds: Array.isArray(c.projectIds)
            ? c.projectIds.filter((pid) => VALID_PROJECT_IDS.includes(pid))
            : ["PROJ-01"],
          priorities: Array.isArray(c.priorities) ? c.priorities.join("; ") : c.priorities || "",
          actions: Array.isArray(c.actions)
            ? c.actions.map((a, ai) => ({
                id: a.id || `ACT-${ai + 1}`,
                description: a.description || "",
                state: normalizeActionState(a.state),
              }))
            : [],
          results: Array.isArray(c.results) ? c.results.join(" | ") : c.results || "",
          pendencies: Array.isArray(c.pendencies) ? c.pendencies.join(" | ") : c.pendencies || "",
          learnings: Array.isArray(c.learnings) ? c.learnings.join(" | ") : c.learnings || "",
          decisions: Array.isArray(c.decisions) ? c.decisions.join(" | ") : c.decisions || "",
          nextCycleGoal: c.nextCycleGoal || "",
        }))
      : [];

    const missions = Array.isArray(parsed.missions)
      ? parsed.missions.map((m, i) => ({
          ...m,
          id: m.id || `MISS-${Date.now()}-${i}`,
          projectId: normalizeProjectId(m.projectId),
          resources: Array.isArray(m.resources) ? m.resources.join("; ") : m.resources || "",
          steps: Array.isArray(m.steps) ? m.steps : [],
        }))
      : [];

    return {
      ...fallback,
      ...parsed,
      meta: { ...fallback.meta, ...(parsed.meta || {}), version: APP_VERSION },
      projects: Array.from(projectMap.values()),
      tasks: Array.isArray(parsed.tasks) ? parsed.tasks : [],
      missions,
      cycles,
      memory: Array.isArray(parsed.memory)
        ? parsed.memory.map((m, i) => normalizeMemoryRecord(m, i))
        : [],
      documents: Array.isArray(parsed.documents) ? parsed.documents : [],
      radar: Array.isArray(parsed.radar)
        ? parsed.radar.map((r, i) => normalizeRadarSignal(r, i))
        : [],
      content: Array.isArray(parsed.content)
        ? parsed.content.map((c, i) => normalizeContentItem(c, i))
        : [],
      tracks: Array.isArray(parsed.tracks)
        ? parsed.tracks.map((t, i) => normalizeTrackItem(t, i))
        : [],
      auditLog: Array.isArray(parsed.auditLog) ? parsed.auditLog : fallback.auditLog,
      importHistory: Array.isArray(parsed.importHistory) ? parsed.importHistory : [],
      stagedPackageText:
        typeof parsed.stagedPackageText === "string" && parsed.stagedPackageText.trim()
          ? parsed.stagedPackageText
          : fallback.stagedPackageText,
      stagedPackageName: parsed.stagedPackageName || fallback.stagedPackageName,
      commandHistory: Array.isArray(parsed.commandHistory)
        ? parsed.commandHistory
        : fallback.commandHistory,
    };
  } catch {
    return fallback;
  }
}

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: "" };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || "Erro inesperado durante a renderização.",
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#0B0B0B] text-[#F2F2F2] p-6 flex items-center justify-center">
          <div className="max-w-lg w-full bg-[#151515] border border-[#8B0000] rounded-xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-[#F2F2F2] font-semibold">
              <AlertTriangle className="w-5 h-5 text-[#8B0000]" />
              <span>TONY | J.A.R.V.I.S. 1.0 — Falha de Renderização Capturada</span>
            </div>
            <p className="text-sm text-neutral-300">
              Ocorreu um erro de renderização. Seus dados salvos no navegador não foram apagados.
            </p>
            <pre className="text-xs bg-[#0B0B0B] border border-[#252525] rounded p-3 overflow-x-auto text-neutral-300">
              {this.state.errorMessage}
            </pre>
            <button
              type="button"
              onClick={() => this.setState({ hasError: false, errorMessage: "" })}
              className="px-4 py-2 rounded-lg bg-[#8B0000] text-[#F2F2F2] text-sm font-medium hover:opacity-90"
            >
              Tentar recuperar visualização
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function CommandCenterApp() {
  const [state, setState] = useState(() => loadPersistedState());
  const [activeModule, setActiveModule] = useState("command-center");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [commandInput, setCommandInput] = useState("");
  const [selectedProjectId, setSelectedProjectId] = useState("PROJ-01");
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskPriority, setNewTaskPriority] = useState("Média");
  const [newTaskDueDate, setNewTaskDueDate] = useState("");
  const [newTaskNotes, setNewTaskNotes] = useState("");
  const [newDeliverable, setNewDeliverable] = useState("");
  const [newDecision, setNewDecision] = useState("");

  const [missionForm, setMissionForm] = useState({
    name: "",
    projectId: "PROJ-01",
    objective: "",
    priority: "Alta",
    deadline: "",
    status: "Planejada",
    resources: "",
    expectedResult: "",
    pendencies: "",
    stepsText: "",
  });
  const [cycleForm, setCycleForm] = useState({
    number: (state.cycles?.length || 0) + 1,
    objective: "",
    projectIds: ["PROJ-01", "PROJ-05"],
    priorities: "",
    status: "PLANEJADO",
    actionsText: "",
    pendencies: "",
    decisions: "",
    nextCycleGoal: "",
  });

  const [memorySubTab, setMemorySubTab] = useState("records");
  const [memorySearch, setMemorySearch] = useState("");
  const [memoryCategoryFilter, setMemoryCategoryFilter] = useState("ALL");
  const [memoryProjectFilter, setMemoryProjectFilter] = useState("ALL");
  const [memoryTagFilter, setMemoryTagFilter] = useState("");
  const [memoryForm, setMemoryForm] = useState({
    title: "",
    category: "Conhecimento Técnico",
    memoryType: "Técnicas",
    projectId: "PROJ-05",
    missionId: "",
    source: "",
    evidence: "",
    application: "",
    content: "",
    tagsText: "",
    validationStatus: "Em análise",
  });
  const [docForm, setDocForm] = useState({
    title: "",
    projectId: "PROJ-05",
    docType: "Referência Técnica",
    summary: "",
    fileRef: "",
    tagsText: "",
  });

  const [radarSearch, setRadarSearch] = useState("");
  const [radarProjectFilter, setRadarProjectFilter] = useState("ALL");
  const [radarUrgencyFilter, setRadarUrgencyFilter] = useState("ALL");
  const [showDiscardedRadar, setShowDiscardedRadar] = useState(false);
  const [discardReasons, setDiscardReasons] = useState({});
  const [radarForm, setRadarForm] = useState({
    title: "",
    category: "Industrial",
    projectId: "PROJ-05",
    source: "",
    link: "",
    description: "",
    evidence: "",
    relevance: 70,
    confidence: 70,
    impact: 70,
    urgency: "Média",
    opportunityType: "Oportunidade",
    recommendation: "Investigar",
    nextAction: "",
    tagsText: "",
  });

  const [contentPlatformFilter, setContentPlatformFilter] = useState("ALL");
  const [contentForm, setContentForm] = useState({
    topic: "",
    projectId: "PROJ-01",
    platform: "LinkedIn Industrial",
    audience: "",
    objective: "",
    stage: "TEMA",
    hook: "",
    context: "",
    technicalAnalysis: "",
    body: "",
    conclusion: "",
    cta: "",
    hashtagsText: "",
    visualProposal: "",
    mediaPrompt: "",
    videoPrompt: "",
    narration: "",
    scenes: "",
    screenText: "",
    rhythmNotes: "",
    retentionNotes: "",
    carouselOutline: "",
    reelsOutline: "",
    storiesOutline: "",
    facts: "",
    argumentation: "",
    reflection: "",
    positioning: "",
    repurposeNotes: "",
  });

  const [trackForm, setTrackForm] = useState({
    title: "",
    area: "Sopro por extrusão",
    competency: "",
    currentLevel: "Em estruturação",
    desiredLevel: "Aplicação comprovada",
    stage: "ESTUDAR",
    theoryProgress: 0,
    practicalProgress: 0,
    objective: "",
    modules: "",
    studies: "",
    exercises: "",
    caseAnalysis: "",
    practicalApplication: "",
    evaluation: "",
    evidence: "",
    nextStep: "",
  });

  const [conflictPolicy, setConflictPolicy] = useState("preserve");
  const [auditReport, setAuditReport] = useState(null);
  const [statusBanner, setStatusBanner] = useState("");
  const [confirmModal, setConfirmModal] = useState(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignora erro de cota caso o navegador bloqueie escrita
    }
  }, [state]);

  const appendAudit = (action, status = "Validada", details = "") => {
    const entry = {
      id: `AUD-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
      action,
      status,
      details,
    };
    setState((prev) => ({
      ...prev,
      auditLog: [entry, ...(prev.auditLog || [])],
    }));
  };

  const notify = (msg) => {
    setStatusBanner(msg);
  };

  const getProjectName = (pid) =>
    state.projects.find((p) => p.id === pid)?.name || pid;

  const metrics = useMemo(() => {
    const activeProjects = state.projects.length;
    const totalTasks = state.tasks.length;
    const completedTasks = state.tasks.filter((t) => t.completed).length;
    const pendingTasks = totalTasks - completedTasks;

    const totalMissions = state.missions.length;
    const activeMissions = state.missions.filter(
      (m) => m.status === "Em execução" || m.status === "Em análise"
    ).length;
    const completedMissions = state.missions.filter((m) => m.status === "Concluída").length;
    const blockedMissions = state.missions.filter((m) => m.status === "Bloqueada").length;

    const activeRadar = state.radar.filter((r) => r.status !== "Descartado");
    const highUrgencyRadar = activeRadar.filter(
      (r) => r.urgency === "Alta" || r.urgency === "Crítica"
    ).length;

    const totalContent = state.content.length;
    const publishedContent = state.content.filter((c) => c.publishedConfirmed).length;
    const pendingContent = totalContent - publishedContent;

    const totalTracks = state.tracks.length;
    const validatedPracticalTracks = state.tracks.filter(
      (t) => (t.practicalProgress || 0) > 0 && Boolean((t.evidence || "").trim())
    ).length;

    return {
      activeProjects,
      totalTasks,
      completedTasks,
      pendingTasks,
      totalMissions,
      activeMissions,
      completedMissions,
      blockedMissions,
      totalCycles: state.cycles.length,
      totalMemory: state.memory.length,
      totalDocs: state.documents.length,
      activeRadarCount: activeRadar.length,
      highUrgencyRadar,
      totalContent,
      publishedContent,
      pendingContent,
      totalTracks,
      validatedPracticalTracks,
    };
  }, [state]);

  const handleRunCommand = (rawInput) => {
    const query = (rawInput ?? commandInput).trim();
    if (!query) return;
    const now = new Date().toISOString().slice(0, 10);
    const lower = query.toLowerCase();

    let reply = "";

    if (lower.includes("radar") || lower.includes("abrir radar")) {
      setActiveModule("radar");
      reply = `Navegando para INTELLIGENCE RADAR. Sinais ativos: ${metrics.activeRadarCount} (${metrics.highUrgencyRadar} de prioridade/urgência Alta ou Crítica).`;
    } else if (lower.includes("projeto") || lower.includes("projetos")) {
      setActiveModule("projects");
      reply = `Navegando para PROJECTS. 5 projetos ativos: ${state.projects
        .map((p) => `${p.id} (${p.name})`)
        .join(", ")}.`;
    } else if (lower.includes("memória") || lower.includes("memoria")) {
      setActiveModule("memory");
      reply = `Navegando para MEMORY & KNOWLEDGE. Registros atuais: ${metrics.totalMemory} na memória e ${metrics.totalDocs} documentos.`;
    } else if (lower.includes("conteúdo") || lower.includes("conteudo") || lower.includes("produzir")) {
      setActiveModule("content-studio");
      reply = `Navegando para CONTENT STUDIO. Peças registradas: ${metrics.totalContent} (${metrics.publishedContent} com publicação confirmada).`;
    } else if (lower.includes("missão") || lower.includes("missao") || lower.includes("ciclo")) {
      setActiveModule("missions");
      reply = `Navegando para MISSIONS & EXECUTION. Missões: ${metrics.totalMissions} | Ciclos: ${metrics.totalCycles}.`;
    } else if (lower.includes("evolução") || lower.includes("evolucao") || lower.includes("desenvolvimento") || lower.includes("trilha")) {
      setActiveModule("development");
      reply = `Navegando para DEVELOPMENT. Trilhas: ${metrics.totalTracks} | Com prática validada + evidência: ${metrics.validatedPracticalTracks}.`;
    } else if (lower.includes("métrica") || lower.includes("metrica") || lower.includes("performance") || lower.includes("indicador")) {
      setActiveModule("performance");
      reply = `Navegando para PERFORMANCE. Tarefas concluídas: ${metrics.completedTasks}/${metrics.totalTasks} | Missões concluídas: ${metrics.completedMissions}/${metrics.totalMissions}.`;
    } else if (lower.includes("governança") || lower.includes("governanca") || lower.includes("config")) {
      setActiveModule("governance");
      reply = `Navegando para GOVERNANCE & SETTINGS. Entradas no log de auditoria: ${state.auditLog.length}.`;
    } else if (lower.startsWith("criar tarefa:") || lower.startsWith("nova tarefa:")) {
      const title = query.split(":").slice(1).join(":").trim() || "Tarefa criada via comando local";
      const newTask = {
        id: `TSK-${Date.now()}`,
        title,
        projectId: selectedProjectId,
        priority: "Média",
        dueDate: "",
        completed: false,
        notes: "Criada pelo terminal local do Command Center.",
      };
      setState((prev) => ({
        ...prev,
        tasks: [newTask, ...prev.tasks],
      }));
      appendAudit(`Tarefa criada via comando: ${title}`, "Validada", `Projeto ${selectedProjectId}`);
      reply = `Tarefa "${title}" adicionada ao projeto ${selectedProjectId}.`;
    } else if (lower.startsWith("registrar aprendizado:") || lower.startsWith("novo aprendizado:")) {
      const text = query.split(":").slice(1).join(":").trim();
      if (!text) {
        reply = 'Informe o texto após "registrar aprendizado:".';
      } else {
        const mem = normalizeMemoryRecord({
          id: `MEM-${Date.now()}`,
          title: text.slice(0, 64),
          content: text,
          category: "Aprendizados",
          memoryType: "Aprendizados",
          projectId: "PROJ-05",
          source: "Command Center",
          date: now,
          tags: ["aprendizado", "comando-local"],
          validationStatus: "Em análise",
        });
        setState((prev) => ({
          ...prev,
          memory: [mem, ...prev.memory],
        }));
        appendAudit(`Aprendizado registrado em Memória: ${mem.title}`, "Em análise", "PROJ-05");
        reply = `Aprendizado registrado em MEMORY & KNOWLEDGE (${mem.id}).`;
      }
    } else if (lower.includes("prioridade") || lower.includes("status")) {
      const highProjects = state.projects.filter((p) => p.priority === "Alta").map((p) => `${p.id} - ${p.name}`);
      reply = `Status local (${now}): Projetos prioridade Alta: ${highProjects.join("; ")}. Tarefas pendentes: ${metrics.pendingTasks}. Missões bloqueadas: ${metrics.blockedMissions}. Nenhuma IA externa conectada.`;
    } else {
      reply = `Comando local não reconhecido exatamente ("${query}"). Use comandos como "consultar status", "analisar prioridades", "abrir radar", "criar tarefa: <título>" ou "registrar aprendizado: <texto>". Sem IA externa conectada.`;
    }

    setState((prev) => ({
      ...prev,
      commandHistory: [
        ...prev.commandHistory,
        { id: `U-${Date.now()}`, role: "user", text: query, time: now },
        { id: `A-${Date.now() + 1}`, role: "assistant", text: reply, time: now },
      ],
    }));
    if (!rawInput) setCommandInput("");
  };

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    const task = {
      id: `TSK-${Date.now()}`,
      title: newTaskTitle.trim(),
      projectId: selectedProjectId,
      priority: newTaskPriority,
      dueDate: newTaskDueDate,
      completed: false,
      notes: newTaskNotes.trim(),
    };
    setState((prev) => ({
      ...prev,
      tasks: [task, ...prev.tasks],
      projects: prev.projects.map((p) =>
        p.id === selectedProjectId
          ? {
              ...p,
              history: [
                { date: new Date().toISOString().slice(0, 10), event: `Tarefa criada: ${task.title}` },
                ...(p.history || []),
              ],
            }
          : p
      ),
    }));
    setNewTaskTitle("");
    setNewTaskDueDate("");
    setNewTaskNotes("");
    notify(`Tarefa adicionada em ${selectedProjectId}.`);
  };

  const toggleTaskComplete = (taskId) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) => (t.id === taskId ? { ...t, completed: !t.completed } : t)),
    }));
  };

  const requestDeleteTask = (task) => {
    setConfirmModal({
      title: "Confirmar exclusão de tarefa",
      message: `Deseja excluir permanentemente a tarefa "${task.title}"?`,
      onConfirm: () => {
        setState((prev) => ({
          ...prev,
          tasks: prev.tasks.filter((t) => t.id !== task.id),
        }));
        appendAudit(`Tarefa excluída: ${task.title}`, "Concluída", task.projectId);
        setConfirmModal(null);
      },
    });
  };

  const handleAddProjectDeliverable = (e) => {
    e.preventDefault();
    if (!newDeliverable.trim()) return;
    const val = newDeliverable.trim();
    setState((prev) => ({
      ...prev,
      projects: prev.projects.map((p) =>
        p.id === selectedProjectId
          ? {
              ...p,
              deliverables: [val, ...(p.deliverables || [])],
              history: [
                { date: new Date().toISOString().slice(0, 10), event: `Entrega registrada: ${val}` },
                ...(p.history || []),
              ],
            }
          : p
      ),
    }));
    setNewDeliverable("");
  };

  const handleAddProjectDecision = (e) => {
    e.preventDefault();
    if (!newDecision.trim()) return;
    const val = newDecision.trim();
    setState((prev) => ({
      ...prev,
      projects: prev.projects.map((p) =>
        p.id === selectedProjectId
          ? {
              ...p,
              decisions: [val, ...(p.decisions || [])],
              history: [
                { date: new Date().toISOString().slice(0, 10), event: `Decisão registrada: ${val}` },
                ...(p.history || []),
              ],
            }
          : p
      ),
    }));
    setNewDecision("");
  };

  const handleCreateMission = (e) => {
    e.preventDefault();
    if (!missionForm.name.trim()) return;
    const steps = missionForm.stepsText
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean)
      .map((label, idx) => ({ id: `STP-${Date.now()}-${idx}`, label, done: false }));

    const mission = {
      id: `MISS-${Date.now()}`,
      name: missionForm.name.trim(),
      projectId: missionForm.projectId,
      objective: missionForm.objective.trim(),
      priority: missionForm.priority,
      date: new Date().toISOString().slice(0, 10),
      deadline: missionForm.deadline,
      status: missionForm.status,
      resources: missionForm.resources.trim(),
      expectedResult: missionForm.expectedResult.trim(),
      obtainedResult: "",
      pendencies: missionForm.pendencies.trim(),
      steps,
    };
    setState((prev) => ({
      ...prev,
      missions: [mission, ...prev.missions],
    }));
    appendAudit(`Missão criada: ${mission.name}`, mission.status, mission.projectId);
    setMissionForm({
      name: "",
      projectId: "PROJ-01",
      objective: "",
      priority: "Alta",
      deadline: "",
      status: "Planejada",
      resources: "",
      expectedResult: "",
      pendencies: "",
      stepsText: "",
    });
    notify(`Missão "${mission.name}" criada.`);
  };

  const toggleMissionStep = (missionId, stepId) => {
    setState((prev) => ({
      ...prev,
      missions: prev.missions.map((m) =>
        m.id === missionId
          ? {
              ...m,
              steps: (m.steps || []).map((st) =>
                st.id === stepId ? { ...st, done: !st.done } : st
              ),
            }
          : m
      ),
    }));
  };

  const updateMissionStatus = (missionId, status) => {
    setState((prev) => ({
      ...prev,
      missions: prev.missions.map((m) => (m.id === missionId ? { ...m, status } : m)),
    }));
  };

  const handleCreateCycle = (e) => {
    e.preventDefault();
    if (!cycleForm.objective.trim()) return;
    const actions = cycleForm.actionsText
      .split("\n")
      .map((a) => a.trim())
      .filter(Boolean)
      .map((description, idx) => ({
        id: `ACT-${Date.now()}-${idx}`,
        description,
        state: "Planejado",
      }));

    const cycle = {
      id: `CIC-${Date.now()}`,
      number: Number(cycleForm.number) || state.cycles.length + 1,
      objective: cycleForm.objective.trim(),
      projectIds: cycleForm.projectIds.length ? cycleForm.projectIds : ["PROJ-01"],
      priorities: cycleForm.priorities.trim(),
      status: cycleForm.status,
      actions,
      results: "",
      pendencies: cycleForm.pendencies.trim(),
      learnings: "",
      decisions: cycleForm.decisions.trim(),
      nextCycleGoal: cycleForm.nextCycleGoal.trim(),
    };
    setState((prev) => ({
      ...prev,
      cycles: [cycle, ...prev.cycles],
    }));
    appendAudit(`Ciclo #${cycle.number} criado`, cycle.status, cycle.objective);
    setCycleForm({
      number: cycle.number + 1,
      objective: "",
      projectIds: ["PROJ-01", "PROJ-05"],
      priorities: "",
      status: "PLANEJADO",
      actionsText: "",
      pendencies: "",
      decisions: "",
      nextCycleGoal: "",
    });
    notify(`Ciclo #${cycle.number} criado.`);
  };

  const updateCycleActionState = (cycleId, actionId, newState) => {
    setState((prev) => ({
      ...prev,
      cycles: prev.cycles.map((c) =>
        c.id === cycleId
          ? {
              ...c,
              actions: (c.actions || []).map((a) =>
                a.id === actionId ? { ...a, state: newState } : a
              ),
            }
          : c
      ),
    }));
  };

  const handleAddMemory = (e) => {
    e.preventDefault();
    if (!memoryForm.title.trim() || !memoryForm.content.trim()) return;
    const record = normalizeMemoryRecord({
      id: `MEM-${Date.now()}`,
      title: memoryForm.title.trim(),
      category: memoryForm.category,
      memoryType: memoryForm.memoryType,
      projectId: memoryForm.projectId,
      missionId: memoryForm.missionId,
      source: memoryForm.source.trim(),
      evidence: memoryForm.evidence.trim(),
      application: memoryForm.application.trim(),
      content: memoryForm.content.trim(),
      date: new Date().toISOString().slice(0, 10),
      tags: memoryForm.tagsText
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      validationStatus: memoryForm.validationStatus,
    });
    setState((prev) => ({
      ...prev,
      memory: [record, ...prev.memory],
    }));
    appendAudit(`Registro de memória adicionado: ${record.title}`, record.validationStatus, record.projectId);
    setMemoryForm({
      title: "",
      category: "Conhecimento Técnico",
      memoryType: "Técnicas",
      projectId: "PROJ-05",
      missionId: "",
      source: "",
      evidence: "",
      application: "",
      content: "",
      tagsText: "",
      validationStatus: "Em análise",
    });
    notify("Registro salvo em MEMORY & KNOWLEDGE.");
  };

  const cycleMemoryValidation = (memId) => {
    const order = ["Em análise", "Validada", "Revisão necessária"];
    setState((prev) => ({
      ...prev,
      memory: prev.memory.map((m) => {
        if (m.id !== memId) return m;
        const nextStatus = order[(order.indexOf(m.validationStatus || "Em análise") + 1) % order.length];
        return {
          ...m,
          validationStatus: nextStatus,
          history: [
            { date: new Date().toISOString().slice(0, 10), note: `Status alterado para: ${nextStatus}` },
            ...(m.history || []),
          ],
        };
      }),
    }));
  };

  const requestDeleteMemory = (mem) => {
    setConfirmModal({
      title: "Confirmar exclusão de registro",
      message: `Deseja excluir "${mem.title}" de MEMORY & KNOWLEDGE?`,
      onConfirm: () => {
        setState((prev) => ({
          ...prev,
          memory: prev.memory.filter((m) => m.id !== mem.id),
        }));
        setConfirmModal(null);
      },
    });
  };

  const handleAddDocument = (e) => {
    e.preventDefault();
    if (!docForm.title.trim()) return;
    const doc = {
      id: `DOC-${Date.now()}`,
      title: docForm.title.trim(),
      projectId: docForm.projectId,
      docType: docForm.docType,
      summary: docForm.summary.trim(),
      fileRef: docForm.fileRef.trim(),
      date: new Date().toISOString().slice(0, 10),
      tags: docForm.tagsText
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    };
    setState((prev) => ({
      ...prev,
      documents: [doc, ...prev.documents],
    }));
    setDocForm({
      title: "",
      projectId: "PROJ-05",
      docType: "Referência Técnica",
      summary: "",
      fileRef: "",
      tagsText: "",
    });
    notify("Documento/evidência registrado.");
  };

  const handleAddRadarSignal = (e) => {
    e.preventDefault();
    if (!radarForm.title.trim()) return;
    const signal = normalizeRadarSignal({
      id: `RAD-${Date.now()}`,
      title: radarForm.title.trim(),
      category: radarForm.category,
      projectId: radarForm.projectId,
      date: new Date().toISOString().slice(0, 10),
      source: radarForm.source.trim(),
      link: radarForm.link.trim(),
      description: radarForm.description.trim(),
      evidence: radarForm.evidence.trim(),
      relevance: Number(radarForm.relevance),
      confidence: Number(radarForm.confidence),
      impact: Number(radarForm.impact),
      urgency: radarForm.urgency,
      opportunityType: radarForm.opportunityType,
      recommendation: radarForm.recommendation,
      nextAction: radarForm.nextAction.trim(),
      status: "Em análise",
      governanceStatus: "Aguardando autorização",
      tags: radarForm.tagsText
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    });
    setState((prev) => ({
      ...prev,
      radar: [signal, ...prev.radar],
    }));
    appendAudit(`Sinal registrado no Radar: ${signal.title}`, signal.urgency, signal.projectId);
    setRadarForm({
      title: "",
      category: "Industrial",
      projectId: "PROJ-05",
      source: "",
      link: "",
      description: "",
      evidence: "",
      relevance: 70,
      confidence: 70,
      impact: 70,
      urgency: "Média",
      opportunityType: "Oportunidade",
      recommendation: "Investigar",
      nextAction: "",
      tagsText: "",
    });
    notify("Sinal adicionado ao INTELLIGENCE RADAR.");
  };

  const handleDiscardSignal = (signal) => {
    const reason = (discardReasons[signal.id] || "").trim();
    if (!reason) {
      notify("Informe uma justificativa obrigatória antes de descartar o sinal.");
      return;
    }
    const now = new Date().toISOString().slice(0, 10);
    setState((prev) => ({
      ...prev,
      radar: prev.radar.map((r) =>
        r.id === signal.id
          ? {
              ...r,
              status: "Descartado",
              governanceStatus: "Cancelada",
              discardReason: reason,
              analysisHistory: [
                { date: now, note: `Descartado. Justificativa: ${reason}` },
                ...(r.analysisHistory || []),
              ],
            }
          : r
      ),
    }));
    appendAudit(`Sinal descartado: ${signal.title}`, "Cancelada", reason);
    notify(`Sinal "${signal.title}" descartado com justificativa.`);
  };

  const convertRadarSignal = (signal, target) => {
    const alreadyConverted = (signal.convertedRefs || []).some((ref) => ref.target === target);
    if (alreadyConverted) {
      notify(`Este sinal já foi convertido para ${target} (conversão duplicada bloqueada).`);
      return;
    }

    const now = new Date().toISOString().slice(0, 10);
    const refId = `${target.toUpperCase()}-${Date.now()}`;

    setState((prev) => {
      const next = { ...prev };

      if (target === "task") {
        next.tasks = [
          {
            id: refId,
            title: `[Radar] ${signal.title}`,
            projectId: signal.projectId,
            priority: signal.urgency === "Crítica" || signal.urgency === "Alta" ? "Alta" : "Média",
            dueDate: "",
            completed: false,
            notes: signal.nextAction || signal.description || `Origem: ${signal.id}`,
            sourceSignalId: signal.id,
          },
          ...prev.tasks,
        ];
      } else if (target === "mission") {
        next.missions = [
          {
            id: refId,
            name: signal.title,
            projectId: signal.projectId,
            objective: signal.description || signal.nextAction || "Avaliar e executar oportunidade do radar.",
            priority: signal.urgency === "Crítica" || signal.urgency === "Alta" ? "Alta" : "Média",
            date: now,
            deadline: "",
            status: "Aguardando autorização",
            resources: signal.source || "",
            expectedResult: signal.nextAction || "Validação técnica ou operacional",
            obtainedResult: "",
            pendencies: "Aguardando autorização humana",
            steps: [{ id: `STP-${Date.now()}`, label: signal.nextAction || "Analisar sinal", done: false }],
            sourceSignalId: signal.id,
          },
          ...prev.missions,
        ];
      } else if (target === "content") {
        const platform =
          signal.projectId === "PROJ-02"
            ? "TikTok Profissional"
            : signal.projectId === "PROJ-03"
            ? "Instagram Profissional"
            : signal.projectId === "PROJ-04"
            ? "Instagram Pessoal"
            : "LinkedIn Industrial";
        next.content = [
          normalizeContentItem({
            id: refId,
            topic: signal.title,
            projectId: signal.projectId,
            platform,
            stage: "TEMA",
            publishedConfirmed: false,
            hook: signal.title,
            body: signal.description || "",
            repurposeNotes: `Derivado do sinal ${signal.id}`,
          }),
          ...prev.content,
        ];
      } else if (target === "track") {
        next.tracks = [
          normalizeTrackItem({
            id: refId,
            title: `Estudo: ${signal.title}`,
            area: signal.category || "Sopro por extrusão",
            competency: signal.title,
            stage: "ESTUDAR",
            theoryProgress: 0,
            practicalProgress: 0,
            objective: signal.description || "Estudar e validar tecnicamente o sinal do radar.",
            nextStep: signal.nextAction || "Iniciar leitura e análise de evidências",
          }),
          ...prev.tracks,
        ];
      } else if (target === "memory") {
        next.memory = [
          normalizeMemoryRecord({
            id: refId,
            title: signal.title,
            content: `${signal.description || ""} | Evidência: ${signal.evidence || "Não informada"}`,
            category: "Conhecimento Técnico",
            memoryType: "Técnicas",
            projectId: signal.projectId,
            source: signal.source || `Radar (${signal.id})`,
            evidence: signal.evidence || "",
            date: now,
            tags: ["radar", ...(signal.tags || [])],
            validationStatus: "Em análise",
          }),
          ...prev.memory,
        ];
      }

      next.radar = prev.radar.map((r) =>
        r.id === signal.id
          ? {
              ...r,
              status: "Convertido",
              convertedRefs: [...(r.convertedRefs || []), { target, refId, date: now }],
              analysisHistory: [
                { date: now, note: `Convertido para ${target} (${refId}).` },
                ...(r.analysisHistory || []),
              ],
            }
          : r
      );

      return next;
    });

    appendAudit(`Sinal ${signal.id} convertido em ${target}`, "Validada", `Ref: ${refId}`);
    notify(`Sinal convertido em ${target} (${refId}) sem duplicação.`);
  };

  const handleAddContent = (e) => {
    e.preventDefault();
    if (!contentForm.topic.trim()) return;
    const item = normalizeContentItem({
      id: `CNT-${Date.now()}`,
      topic: contentForm.topic.trim(),
      projectId: contentForm.projectId,
      platform: contentForm.platform,
      audience: contentForm.audience.trim(),
      objective: contentForm.objective.trim(),
      stage: contentForm.stage,
      publishedConfirmed: false,
      hook: contentForm.hook.trim(),
      context: contentForm.context.trim(),
      technicalAnalysis: contentForm.technicalAnalysis.trim(),
      body: contentForm.body.trim(),
      conclusion: contentForm.conclusion.trim(),
      cta: contentForm.cta.trim(),
      hashtags: contentForm.hashtagsText
        .split(",")
        .map((h) => h.trim())
        .filter(Boolean),
      visualProposal: contentForm.visualProposal.trim(),
      mediaPrompt: contentForm.mediaPrompt.trim(),
      videoPrompt: contentForm.videoPrompt.trim(),
      narration: contentForm.narration.trim(),
      scenes: contentForm.scenes.trim(),
      screenText: contentForm.screenText.trim(),
      rhythmNotes: contentForm.rhythmNotes.trim(),
      retentionNotes: contentForm.retentionNotes.trim(),
      carouselOutline: contentForm.carouselOutline.trim(),
      reelsOutline: contentForm.reelsOutline.trim(),
      storiesOutline: contentForm.storiesOutline.trim(),
      facts: contentForm.facts.trim(),
      argumentation: contentForm.argumentation.trim(),
      reflection: contentForm.reflection.trim(),
      positioning: contentForm.positioning.trim(),
      repurposeNotes: contentForm.repurposeNotes.trim(),
    });
    setState((prev) => ({
      ...prev,
      content: [item, ...prev.content],
    }));
    appendAudit(`Conteúdo registrado: ${item.topic}`, item.stage, item.platform);
    setContentForm({
      topic: "",
      projectId: "PROJ-01",
      platform: "LinkedIn Industrial",
      audience: "",
      objective: "",
      stage: "TEMA",
      hook: "",
      context: "",
      technicalAnalysis: "",
      body: "",
      conclusion: "",
      cta: "",
      hashtagsText: "",
      visualProposal: "",
      mediaPrompt: "",
      videoPrompt: "",
      narration: "",
      scenes: "",
      screenText: "",
      rhythmNotes: "",
      retentionNotes: "",
      carouselOutline: "",
      reelsOutline: "",
      storiesOutline: "",
      facts: "",
      argumentation: "",
      reflection: "",
      positioning: "",
      repurposeNotes: "",
    });
    notify("Peça editorial registrada no CONTENT STUDIO.");
  };

  const updateContentStage = (contentId, stage) => {
    setState((prev) => ({
      ...prev,
      content: prev.content.map((c) => (c.id === contentId ? { ...c, stage } : c)),
    }));
  };

  const confirmContentPublication = (item) => {
    setConfirmModal({
      title: "Confirmar publicação realizada",
      message: `Você confirma que "${item.topic}" foi efetivamente publicado em ${item.platform}?`,
      onConfirm: () => {
        setState((prev) => ({
          ...prev,
          content: prev.content.map((c) =>
            c.id === item.id ? { ...c, publishedConfirmed: true, stage: "PUBLICAÇÃO" } : c
          ),
        }));
        appendAudit(`Publicação confirmada: ${item.topic}`, "Concluída", item.platform);
        setConfirmModal(null);
      },
    });
  };

  const updateContentMetric = (contentId, field, value) => {
    setState((prev) => ({
      ...prev,
      content: prev.content.map((c) =>
        c.id === contentId ? { ...c, metrics: { ...(c.metrics || {}), [field]: value } } : c
      ),
    }));
  };

  const handleAddTrack = (e) => {
    e.preventDefault();
    if (!trackForm.title.trim()) return;
    const track = normalizeTrackItem({
      id: `TRK-${Date.now()}`,
      ...trackForm,
      title: trackForm.title.trim(),
      theoryProgress: Number(trackForm.theoryProgress) || 0,
      practicalProgress: Number(trackForm.practicalProgress) || 0,
    });
    setState((prev) => ({
      ...prev,
      tracks: [track, ...prev.tracks],
    }));
    appendAudit(`Trilha criada em Development: ${track.title}`, track.stage, track.area);
    setTrackForm({
      title: "",
      area: "Sopro por extrusão",
      competency: "",
      currentLevel: "Em estruturação",
      desiredLevel: "Aplicação comprovada",
      stage: "ESTUDAR",
      theoryProgress: 0,
      practicalProgress: 0,
      objective: "",
      modules: "",
      studies: "",
      exercises: "",
      caseAnalysis: "",
      practicalApplication: "",
      evaluation: "",
      evidence: "",
      nextStep: "",
    });
    notify("Trilha adicionada ao módulo DEVELOPMENT.");
  };

  const updateTrackStage = (trackId, stage) => {
    setState((prev) => ({
      ...prev,
      tracks: prev.tracks.map((t) => (t.id === trackId ? { ...t, stage } : t)),
    }));
  };

  const handleAuditStagedPackage = () => {
    try {
      const parsed = JSON.parse(state.stagedPackageText);
      if (!parsed || typeof parsed !== "object") {
        setAuditReport({ ok: false, errors: ["O conteúdo deve ser um objeto JSON válido."] });
        return;
      }

      const errors = [];
      const warnings = [];
      const newCounts = {};
      const conflictCounts = {};

      if (containsForbiddenTerm(parsed)) {
        errors.push("Bloqueado por escopo: encontrados termos proibidos (Consórcios ou DYMET).");
      }

      const checkCollection = (key, existingArr, label) => {
        if (!Array.isArray(parsed[key])) return;
        newCounts[label] = 0;
        conflictCounts[label] = 0;
        parsed[key].forEach((item, idx) => {
          if (item.projectId && !VALID_PROJECT_IDS.includes(item.projectId)) {
            errors.push(`${label}[${idx}] possui projectId inválido: ${item.projectId}`);
          }
          if (Array.isArray(item.projectIds)) {
            item.projectIds.forEach((pid) => {
              if (!VALID_PROJECT_IDS.includes(pid)) {
                errors.push(`${label}[${idx}] possui projectIds inválido: ${pid}`);
              }
            });
          }
          const titleKey = (item.title || item.name || item.topic || item.objective || "").toLowerCase();
          const exists = existingArr.some(
            (ex) =>
              (item.id && ex.id === item.id) ||
              (titleKey &&
                (ex.title || ex.name || ex.topic || ex.objective || "").toLowerCase() === titleKey)
          );
          if (exists) {
            conflictCounts[label] += 1;
          } else {
            newCounts[label] += 1;
          }
        });
      };

      if (Array.isArray(parsed.projectUpdates)) {
        parsed.projectUpdates.forEach((pu, idx) => {
          if (!VALID_PROJECT_IDS.includes(pu.id)) {
            errors.push(`projectUpdates[${idx}] com ID inválido: ${pu.id}`);
          }
        });
        newCounts["Projetos (atualizações)"] = parsed.projectUpdates.length;
      }

      checkCollection("tasks", state.tasks, "Tarefas");
      checkCollection("missions", state.missions, "Missões");
      checkCollection("cycles", state.cycles, "Ciclos");
      checkCollection("memory", state.memory, "Memória");
      checkCollection("radar", state.radar, "Radar");
      checkCollection("content", state.content, "Conteúdo");
      checkCollection("tracks", state.tracks, "Trilhas");

      if (Object.keys(newCounts).length === 0) {
        warnings.push("Nenhuma coleção reconhecida encontrada no JSON.");
      }

      setAuditReport({
        ok: errors.length === 0,
        errors,
        warnings,
        newCounts,
        conflictCounts,
        parsed,
      });
    } catch (err) {
      setAuditReport({
        ok: false,
        errors: [`Falha ao interpretar JSON: ${err.message}`],
      });
    }
  };

  const handleConfirmImportPackage = () => {
    if (!auditReport?.ok || !auditReport.parsed) {
      notify("Execute primeiro a verificação e garanta que não há erros de escopo ou sintaxe.");
      return;
    }

    const pkg = auditReport.parsed;
    const now = new Date().toISOString().slice(0, 10);

    const mergeList = (existing, incoming, normalizer, getLabel) => {
      if (!Array.isArray(incoming)) return existing;
      const list = [...existing];
      incoming.forEach((rawItem, idx) => {
        const norm = normalizer(rawItem, idx);
        const matchIdx = list.findIndex(
          (ex) =>
            (norm.id && ex.id === norm.id) ||
            (getLabel(norm) && getLabel(ex).toLowerCase() === getLabel(norm).toLowerCase())
        );
        if (matchIdx >= 0) {
          if (conflictPolicy === "overwrite") {
            list[matchIdx] = { ...list[matchIdx], ...norm, id: list[matchIdx].id };
          }
        } else {
          list.unshift(norm);
        }
      });
      return list;
    };

    setState((prev) => {
      const updatedProjects = prev.projects.map((proj) => {
        const up = Array.isArray(pkg.projectUpdates)
          ? pkg.projectUpdates.find((u) => u.id === proj.id)
          : null;
        if (!up) return proj;
        const nextDeliverables = Array.from(
          new Set([...(up.deliverables || []), ...(proj.deliverables || [])])
        );
        const nextDecisions = Array.from(
          new Set([...(up.decisions || []), ...(proj.decisions || [])])
        );
        return {
          ...proj,
          priority: up.priority || proj.priority,
          deliverables: nextDeliverables,
          decisions: nextDecisions,
          history: [
            { date: now, event: "Diretrizes atualizadas via Knowledge Initialization." },
            ...(proj.history || []),
          ],
        };
      });

      const nextCycles = Array.isArray(pkg.cycles)
        ? mergeList(
            prev.cycles,
            pkg.cycles.map((c, idx) => ({
              ...c,
              id: c.id || `CIC-${Date.now()}-${idx}`,
              projectIds: Array.isArray(c.projectIds)
                ? c.projectIds.filter((pid) => VALID_PROJECT_IDS.includes(pid))
                : ["PROJ-01"],
              priorities: Array.isArray(c.priorities) ? c.priorities.join("; ") : c.priorities || "",
              actions: Array.isArray(c.actions)
                ? c.actions.map((a, ai) => ({
                    id: a.id || `ACT-${ai + 1}`,
                    description: a.description || "",
                    state: normalizeActionState(a.state),
                  }))
                : [],
              results: Array.isArray(c.results) ? c.results.join(" | ") : c.results || "",
              pendencies: Array.isArray(c.pendencies) ? c.pendencies.join(" | ") : c.pendencies || "",
              learnings: Array.isArray(c.learnings) ? c.learnings.join(" | ") : c.learnings || "",
              decisions: Array.isArray(c.decisions) ? c.decisions.join(" | ") : c.decisions || "",
            })),
            (x) => x,
            (x) => x.objective || ""
          )
        : prev.cycles;

      const nextMissions = Array.isArray(pkg.missions)
        ? mergeList(
            prev.missions,
            pkg.missions.map((m, idx) => ({
              ...m,
              id: m.id || `MISS-${Date.now()}-${idx}`,
              projectId: normalizeProjectId(m.projectId),
              resources: Array.isArray(m.resources) ? m.resources.join("; ") : m.resources || "",
              steps: Array.isArray(m.steps) ? m.steps : [],
            })),
            (x) => x,
            (x) => x.name || ""
          )
        : prev.missions;

      const historyEntry = {
        id: `IMP-${Date.now()}`,
        date: now,
        source: state.stagedPackageName || "Pacote JSON",
        policy: conflictPolicy,
        summary: auditReport.newCounts,
      };

      return {
        ...prev,
        projects: updatedProjects,
        tasks: mergeList(prev.tasks, pkg.tasks, (x) => x, (x) => x.title || ""),
        missions: nextMissions,
        cycles: nextCycles,
        memory: mergeList(prev.memory, pkg.memory, normalizeMemoryRecord, (x) => x.title || ""),
        radar: mergeList(prev.radar, pkg.radar, normalizeRadarSignal, (x) => x.title || ""),
        content: mergeList(prev.content, pkg.content, normalizeContentItem, (x) => x.topic || ""),
        tracks: mergeList(prev.tracks, pkg.tracks, normalizeTrackItem, (x) => x.title || ""),
        importHistory: [historyEntry, ...(prev.importHistory || [])],
        auditLog: [
          {
            id: `AUD-${Date.now()}`,
            date: now,
            action: `Importação confirmada (${state.stagedPackageName})`,
            status: "Validada",
            details: `Política: ${conflictPolicy}`,
          },
          ...(prev.auditLog || []),
        ],
      };
    });

    setAuditReport(null);
    notify("Pacote de conhecimento importado e mesclado com sucesso.");
  };

  const handleExportFullBackup = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `tony-jarvis-command-center-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify("Backup JSON exportado.");
  };

  const handleUploadPackageFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === "string" ? reader.result : "";
      setState((prev) => ({
        ...prev,
        stagedPackageText: text,
        stagedPackageName: file.name,
      }));
      setAuditReport(null);
      notify(`Arquivo "${file.name}" carregado na área de verificação.`);
    };
    reader.readAsText(file);
  };

  const selectedProject =
    state.projects.find((p) => p.id === selectedProjectId) || state.projects[0];
  const selectedProjectTasks = state.tasks.filter((t) => t.projectId === selectedProject.id);

  const filteredMemory = state.memory.filter((m) => {
    const matchesSearch =
      !memorySearch.trim() ||
      (m.title || "").toLowerCase().includes(memorySearch.toLowerCase()) ||
      (m.content || "").toLowerCase().includes(memorySearch.toLowerCase()) ||
      (m.tags || []).some((t) => t.toLowerCase().includes(memorySearch.toLowerCase()));
    const matchesCat = memoryCategoryFilter === "ALL" || m.category === memoryCategoryFilter;
    const matchesProj = memoryProjectFilter === "ALL" || m.projectId === memoryProjectFilter;
    const matchesTag =
      !memoryTagFilter || (m.tags || []).some((t) => t.toLowerCase() === memoryTagFilter.toLowerCase());
    return matchesSearch && matchesCat && matchesProj && matchesTag;
  });

  const allMemoryTags = Array.from(
    new Set(state.memory.flatMap((m) => m.tags || []).filter(Boolean))
  );

  const filteredRadar = state.radar.filter((r) => {
    const isDiscarded = r.status === "Descartado";
    if (!showDiscardedRadar && isDiscarded) return false;
    if (showDiscardedRadar && !isDiscarded) return false;
    const matchesSearch =
      !radarSearch.trim() ||
      (r.title || "").toLowerCase().includes(radarSearch.toLowerCase()) ||
      (r.description || "").toLowerCase().includes(radarSearch.toLowerCase()) ||
      (r.source || "").toLowerCase().includes(radarSearch.toLowerCase());
    const matchesProj = radarProjectFilter === "ALL" || r.projectId === radarProjectFilter;
    const matchesUrg = radarUrgencyFilter === "ALL" || r.urgency === radarUrgencyFilter;
    return matchesSearch && matchesProj && matchesUrg;
  });

  const filteredContent = state.content.filter(
    (c) => contentPlatformFilter === "ALL" || c.platform === contentPlatformFilter
  );

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#F2F2F2] flex flex-col md:flex-row selection:bg-[#8B0000] selection:text-[#F2F2F2]">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 bg-[#151515] border-r border-[#252525]">
        <div className="p-5 border-b border-[#252525]">
          <div className="flex items-center justify-between">
            <span className="text-xs tracking-widest uppercase text-neutral-400">
              {state.meta.appName}
            </span>
            <span className="text-[11px] px-2 py-0.5 rounded bg-[#252525] text-neutral-300 border border-[#333]">
              v{state.meta.version}
            </span>
          </div>
          <h1 className="mt-1.5 text-lg font-bold tracking-tight text-[#F2F2F2]">
            {state.meta.systemName}
          </h1>
          <p className="mt-1 text-xs text-neutral-400">
            Estado: Operacional Local (sem IA externa)
          </p>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {MODULES.map((mod) => {
            const Icon = mod.icon;
            const active = activeModule === mod.id;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => setActiveModule(mod.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-semibold tracking-wide transition ${
                  active
                    ? "bg-[#8B0000] text-[#F2F2F2]"
                    : "text-neutral-300 hover:bg-[#252525] hover:text-[#F2F2F2]"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{mod.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t border-[#252525] text-[11px] text-neutral-400 space-y-1">
          <div>Escopo oficial: 5 projetos ativos</div>
          <div className="text-neutral-500">Persistência: localStorage ({STORAGE_KEY})</div>
        </div>
      </aside>

      {/* Mobile Top Header & Drawer */}
      <div className="md:hidden sticky top-0 z-30 bg-[#151515] border-b border-[#252525] px-4 py-3 flex items-center justify-between">
        <div>
          <div className="text-[10px] tracking-widest uppercase text-neutral-400">
            {state.meta.appName} · v{state.meta.version}
          </div>
          <div className="text-sm font-bold text-[#F2F2F2]">{state.meta.systemName}</div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveModule("governance")}
            aria-label="Configurações"
            className="p-2 rounded-lg bg-[#252525] text-neutral-200"
          >
            <Settings className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Abrir navegação"
            className="p-2 rounded-lg bg-[#8B0000] text-[#F2F2F2]"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-[#0B0B0B]/95 p-4 overflow-y-auto">
          <div className="flex items-center justify-between pb-3 border-b border-[#252525]">
            <span className="text-sm font-bold">Módulos do Command Center</span>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 rounded-lg bg-[#252525]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="mt-3 grid grid-cols-1 gap-2">
            {MODULES.map((mod) => {
              const Icon = mod.icon;
              const active = activeModule === mod.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => {
                    setActiveModule(mod.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium ${
                    active ? "bg-[#8B0000] text-[#F2F2F2]" : "bg-[#151515] text-neutral-200"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{mod.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 md:pl-64 pb-20 md:pb-10">
        <div className="max-w-6xl mx-auto p-4 sm:p-6 space-y-6">
          <header className="bg-[#151515] border border-[#252525] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-400">
                <span className="font-semibold text-[#F2F2F2]">
                  {MODULES.find((m) => m.id === activeModule)?.label}
                </span>
                <span>·</span>
                <span>{new Date().toISOString().slice(0, 10)}</span>
              </div>
              <p className="text-xs text-neutral-400 mt-0.5">
                Cadeia: Informação → Inteligência → Análise → Decisão → Planejamento → Execução → Validação → Resultado → Aprendizado → Evolução
              </p>
            </div>
            <div className="flex items-center gap-2 self-start sm:self-auto">
              <span className="text-xs px-2.5 py-1 rounded bg-[#252525] text-neutral-200 border border-[#333]">
                IA Externa: Não conectada
              </span>
              <button
                type="button"
                onClick={() => setActiveModule("governance")}
                className="px-3 py-1.5 rounded-lg bg-[#252525] hover:bg-[#303030] text-xs font-medium text-[#F2F2F2] flex items-center gap-1.5"
              >
                <Settings className="w-3.5 h-3.5" />
                <span>Configurações</span>
              </button>
            </div>
          </header>

          {statusBanner && (
            <div className="bg-[#151515] border border-[#8B0000] rounded-xl px-4 py-3 flex items-center justify-between gap-3 text-xs sm:text-sm">
              <div className="flex items-center gap-2 text-[#F2F2F2]">
                <CheckCircle2 className="w-4 h-4 text-[#8B0000] shrink-0" />
                <span>{statusBanner}</span>
              </div>
              <button
                type="button"
                onClick={() => setStatusBanner("")}
                className="text-neutral-400 hover:text-[#F2F2F2]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {activeModule === "command-center" && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="bg-[#151515] border border-[#252525] rounded-xl p-4">
                  <div className="text-xs text-neutral-400">Projetos Ativos</div>
                  <div className="text-2xl font-bold mt-1">{metrics.activeProjects} / 5</div>
                  <div className="text-xs text-neutral-400 mt-1">
                    Tarefas pendentes: {metrics.pendingTasks}
                  </div>
                </div>
                <div className="bg-[#151515] border border-[#252525] rounded-xl p-4">
                  <div className="text-xs text-neutral-400">Missões & Ciclos</div>
                  <div className="text-2xl font-bold mt-1">
                    {metrics.totalMissions}M · {metrics.totalCycles}C
                  </div>
                  <div className="text-xs text-neutral-400 mt-1">
                    Bloqueadas: {metrics.blockedMissions}
                  </div>
                </div>
                <div className="bg-[#151515] border border-[#252525] rounded-xl p-4">
                  <div className="text-xs text-neutral-400">Radar Ativo</div>
                  <div className="text-2xl font-bold mt-1">{metrics.activeRadarCount}</div>
                  <div className="text-xs text-neutral-400 mt-1">
                    Alta/Crítica: {metrics.highUrgencyRadar}
                  </div>
                </div>
                <div className="bg-[#151515] border border-[#252525] rounded-xl p-4">
                  <div className="text-xs text-neutral-400">Memória & Trilhas</div>
                  <div className="text-2xl font-bold mt-1">
                    {metrics.totalMemory}R · {metrics.totalTracks}T
                  </div>
                  <div className="text-xs text-neutral-400 mt-1">
                    Docs: {metrics.totalDocs}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className="lg:col-span-2 bg-[#151515] border border-[#252525] rounded-xl p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2">
                      <Cpu className="w-4 h-4 text-[#8B0000]" />
                      <span>Central de Comando Local</span>
                    </h2>
                    <span className="text-[11px] text-neutral-400">
                      Motor determinístico local (sem IA externa)
                    </span>
                  </div>

                  <div className="bg-[#0B0B0B] border border-[#252525] rounded-lg p-3 h-52 overflow-y-auto space-y-2 text-xs">
                    {state.commandHistory.map((item) => (
                      <div
                        key={item.id}
                        className={`p-2 rounded ${
                          item.role === "user"
                            ? "bg-[#252525] text-[#F2F2F2] ml-6"
                            : "bg-[#151515] text-neutral-200 border border-[#252525] mr-6"
                        }`}
                      >
                        <div className="text-[10px] text-neutral-400 mb-0.5">
                          {item.role === "user" ? "OPERADOR" : "J.A.R.V.I.S. (LOCAL)"} · {item.time}
                        </div>
                        <div>{item.text}</div>
                      </div>
                    ))}
                  </div>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleRunCommand();
                    }}
                    className="flex gap-2"
                  >
                    <input
                      type="text"
                      value={commandInput}
                      onChange={(e) => setCommandInput(e.target.value)}
                      placeholder='Ex.: "consultar status", "abrir radar", "criar tarefa: revisar perfil de parison"'
                      className="flex-1 bg-[#0B0B0B] border border-[#252525] rounded-lg px-3 py-2 text-xs sm:text-sm text-[#F2F2F2] focus:outline-none focus:border-[#8B0000]"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-lg bg-[#8B0000] text-[#F2F2F2] text-xs sm:text-sm font-semibold flex items-center gap-1.5 hover:opacity-90"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Executar</span>
                    </button>
                  </form>
                </div>

                <div className="bg-[#151515] border border-[#252525] rounded-xl p-4 space-y-3">
                  <h2 className="text-sm font-bold uppercase tracking-wider">Comandos Rápidos</h2>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {[
                      { label: "Consultar status", cmd: "consultar status" },
                      { label: "Analisar prioridades", cmd: "analisar prioridades" },
                      { label: "Consultar projetos", cmd: "consultar projetos" },
                      { label: "Abrir radar", cmd: "abrir radar" },
                      { label: "Consultar memória", cmd: "consultar memória" },
                      { label: "Produzir conteúdo", cmd: "produzir conteúdo" },
                      { label: "Missões & ciclos", cmd: "consultar missão" },
                      { label: "Desenvolvimento", cmd: "consultar evolução" },
                    ].map((btn) => (
                      <button
                        key={btn.label}
                        type="button"
                        onClick={() => handleRunCommand(btn.cmd)}
                        className="px-3 py-2 rounded-lg bg-[#0B0B0B] hover:bg-[#252525] border border-[#252525] text-left font-medium text-neutral-200 transition"
                      >
                        {btn.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className="lg:col-span-2 bg-[#151515] border border-[#252525] rounded-xl p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="text-sm font-bold uppercase tracking-wider">
                      Cinco Projetos Oficiais
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveModule("projects")}
                      className="text-xs text-neutral-300 hover:text-[#F2F2F2] flex items-center gap-1"
                    >
                      <span>Gerenciar</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {state.projects.map((proj) => {
                      const pTasks = state.tasks.filter((t) => t.projectId === proj.id);
                      const openCount = pTasks.filter((t) => !t.completed).length;
                      return (
                        <div
                          key={proj.id}
                          onClick={() => {
                            setSelectedProjectId(proj.id);
                            setActiveModule("projects");
                          }}
                          className="cursor-pointer bg-[#0B0B0B] hover:bg-[#1c1c1c] border border-[#252525] rounded-lg p-3 space-y-1.5 transition"
                        >
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold text-[#F2F2F2]">{proj.id}</span>
                            <span className="px-2 py-0.5 rounded bg-[#252525] text-neutral-300">
                              Prioridade: {proj.priority}
                            </span>
                          </div>
                          <div className="text-sm font-semibold text-[#F2F2F2]">{proj.name}</div>
                          <p className="text-xs text-neutral-400 line-clamp-2">{proj.objective}</p>
                          <div className="text-[11px] text-neutral-400 pt-1">
                            Tarefas abertas: {openCount} · Entregas: {(proj.deliverables || []).length}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="bg-[#151515] border border-[#252525] rounded-xl p-4 space-y-3">
                  <h2 className="text-sm font-bold uppercase tracking-wider">
                    Atividade Recente & Governança
                  </h2>
                  <div className="space-y-2 max-h-72 overflow-y-auto">
                    {state.auditLog.slice(0, 8).map((log) => (
                      <div
                        key={log.id}
                        className="bg-[#0B0B0B] border border-[#252525] rounded-lg p-2.5 text-xs space-y-0.5"
                      >
                        <div className="flex items-center justify-between text-neutral-400">
                          <span>{log.date}</span>
                          <span className="text-neutral-300">{log.status}</span>
                        </div>
                        <div className="font-medium text-[#F2F2F2]">{log.action}</div>
                        {log.details && <div className="text-neutral-400">{log.details}</div>}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeModule === "projects" && (
            <div className="space-y-5">
              <div className="flex flex-wrap gap-2">
                {state.projects.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedProjectId(p.id)}
                    className={`px-3 py-2 rounded-lg text-xs font-semibold border transition ${
                      selectedProject.id === p.id
                        ? "bg-[#8B0000] border-[#8B0000] text-[#F2F2F2]"
                        : "bg-[#151515] border-[#252525] text-neutral-300 hover:bg-[#252525]"
                    }`}
                  >
                    {p.id} · {p.name}
                  </button>
                ))}
              </div>

              <div className="bg-[#151515] border border-[#252525] rounded-xl p-5 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-[#252525] pb-4">
                  <div>
                    <div className="text-xs text-neutral-400">
                      {selectedProject.code} · Status: {selectedProject.status}
                    </div>
                    <h2 className="text-xl font-bold">{selectedProject.name}</h2>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-neutral-400">Prioridade:</span>
                    <select
                      value={selectedProject.priority}
                      onChange={(e) => {
                        const val = e.target.value;
                        setState((prev) => ({
                          ...prev,
                          projects: prev.projects.map((p) =>
                            p.id === selectedProject.id ? { ...p, priority: val } : p
                          ),
                        }));
                      }}
                      className="bg-[#0B0B0B] border border-[#252525] rounded-lg px-2.5 py-1 text-xs"
                    >
                      <option value="Baixa">Baixa</option>
                      <option value="Média">Média</option>
                      <option value="Alta">Alta</option>
                      <option value="Crítica">Crítica</option>
                    </select>
                  </div>
                </div>

                <p className="text-sm text-neutral-300">{selectedProject.objective}</p>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <div className="bg-[#0B0B0B] border border-[#252525] rounded-xl p-4 space-y-3">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-300">
                      Tarefas ({selectedProjectTasks.length})
                    </h3>
                    <form onSubmit={handleAddTask} className="space-y-2">
                      <input
                        type="text"
                        value={newTaskTitle}
                        onChange={(e) => setNewTaskTitle(e.target.value)}
                        placeholder="Título da nova tarefa..."
                        className="w-full bg-[#151515] border border-[#252525] rounded-lg px-3 py-2 text-xs text-[#F2F2F2]"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <select
                          value={newTaskPriority}
                          onChange={(e) => setNewTaskPriority(e.target.value)}
                          className="bg-[#151515] border border-[#252525] rounded-lg px-2.5 py-1.5 text-xs"
                        >
                          <option value="Baixa">Prioridade: Baixa</option>
                          <option value="Média">Prioridade: Média</option>
                          <option value="Alta">Prioridade: Alta</option>
                          <option value="Crítica">Prioridade: Crítica</option>
                        </select>
                        <input
                          type="date"
                          value={newTaskDueDate}
                          onChange={(e) => setNewTaskDueDate(e.target.value)}
                          className="bg-[#151515] border border-[#252525] rounded-lg px-2.5 py-1.5 text-xs"
                        />
                      </div>
                      <input
                        type="text"
                        value={newTaskNotes}
                        onChange={(e) => setNewTaskNotes(e.target.value)}
                        placeholder="Observações / vínculo..."
                        className="w-full bg-[#151515] border border-[#252525] rounded-lg px-3 py-1.5 text-xs"
                      />
                      <button
                        type="submit"
                        className="w-full py-2 rounded-lg bg-[#8B0000] text-[#F2F2F2] text-xs font-semibold flex items-center justify-center gap-1.5"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Adicionar Tarefa</span>
                      </button>
                    </form>

                    <div className="space-y-2 max-h-64 overflow-y-auto pt-1">
                      {selectedProjectTasks.length === 0 ? (
                        <div className="text-xs text-neutral-500 py-4 text-center">
                          Nenhuma tarefa cadastrada para este projeto.
                        </div>
                      ) : (
                        selectedProjectTasks.map((t) => (
                          <div
                            key={t.id}
                            className="bg-[#151515] border border-[#252525] rounded-lg p-2.5 flex items-start justify-between gap-2 text-xs"
                          >
                            <div className="flex items-start gap-2">
                              <input
                                type="checkbox"
                                checked={Boolean(t.completed)}
                                onChange={() => toggleTaskComplete(t.id)}
                                className="mt-0.5 accent-[#8B0000]"
                              />
                              <div>
                                <div
                                  className={`font-medium ${
                                    t.completed ? "line-through text-neutral-500" : "text-[#F2F2F2]"
                                  }`}
                                >
                                  {t.title}
                                </div>
                                <div className="text-[11px] text-neutral-400">
                                  Prioridade: {t.priority}
                                  {t.dueDate ? ` · Prazo: ${t.dueDate}` : ""}
                                </div>
                                {t.notes && (
                                  <div className="text-[11px] text-neutral-400 mt-0.5">{t.notes}</div>
                                )}
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => requestDeleteTask(t)}
                              aria-label="Excluir tarefa"
                              className="text-neutral-400 hover:text-[#F2F2F2] p-1"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-[#0B0B0B] border border-[#252525] rounded-xl p-4 space-y-2.5">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-300">
                        Entregas Registradas
                      </h3>
                      <form onSubmit={handleAddProjectDeliverable} className="flex gap-2">
                        <input
                          type="text"
                          value={newDeliverable}
                          onChange={(e) => setNewDeliverable(e.target.value)}
                          placeholder="Nova entrega..."
                          className="flex-1 bg-[#151515] border border-[#252525] rounded-lg px-3 py-1.5 text-xs"
                        />
                        <button
                          type="submit"
                          className="px-3 py-1.5 rounded-lg bg-[#252525] hover:bg-[#333] text-xs font-medium"
                        >
                          Registrar
                        </button>
                      </form>
                      <ul className="space-y-1.5 text-xs text-neutral-300">
                        {(selectedProject.deliverables || []).map((d, i) => (
                          <li key={i} className="bg-[#151515] px-3 py-2 rounded border border-[#252525]">
                            {d}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-[#0B0B0B] border border-[#252525] rounded-xl p-4 space-y-2.5">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-300">
                        Decisões & Diretrizes do Projeto
                      </h3>
                      <form onSubmit={handleAddProjectDecision} className="flex gap-2">
                        <input
                          type="text"
                          value={newDecision}
                          onChange={(e) => setNewDecision(e.target.value)}
                          placeholder="Registrar decisão..."
                          className="flex-1 bg-[#151515] border border-[#252525] rounded-lg px-3 py-1.5 text-xs"
                        />
                        <button
                          type="submit"
                          className="px-3 py-1.5 rounded-lg bg-[#252525] hover:bg-[#333] text-xs font-medium"
                        >
                          Salvar
                        </button>
                      </form>
                      <ul className="space-y-1.5 text-xs text-neutral-300">
                        {(selectedProject.decisions || []).map((dec, i) => (
                          <li key={i} className="bg-[#151515] px-3 py-2 rounded border border-[#252525]">
                            {dec}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-[#0B0B0B] border border-[#252525] rounded-xl p-4 space-y-2">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-300">
                        Histórico do Projeto
                      </h3>
                      <div className="space-y-1.5 max-h-40 overflow-y-auto text-xs text-neutral-400">
                        {(selectedProject.history || []).map((h, i) => (
                          <div key={i} className="bg-[#151515] px-3 py-2 rounded border border-[#252525]">
                            <span className="text-neutral-500 mr-2">{h.date}</span>
                            <span className="text-neutral-200">{h.event}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeModule === "missions" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <form
                  onSubmit={handleCreateMission}
                  className="bg-[#151515] border border-[#252525] rounded-xl p-4 space-y-3"
                >
                  <h2 className="text-sm font-bold uppercase tracking-wider">Nova Missão</h2>
                  <input
                    type="text"
                    value={missionForm.name}
                    onChange={(e) => setMissionForm({ ...missionForm, name: e.target.value })}
                    placeholder="Nome da missão *"
                    className="w-full bg-[#0B0B0B] border border-[#252525] rounded-lg px-3 py-2 text-xs"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <select
                      value={missionForm.projectId}
                      onChange={(e) => setMissionForm({ ...missionForm, projectId: e.target.value })}
                      className="bg-[#0B0B0B] border border-[#252525] rounded-lg px-2.5 py-2 text-xs"
                    >
                      {state.projects.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.id} · {p.name}
                        </option>
                      ))}
                    </select>
                    <select
                      value={missionForm.status}
                      onChange={(e) => setMissionForm({ ...missionForm, status: e.target.value })}
                      className="bg-[#0B0B0B] border border-[#252525] rounded-lg px-2.5 py-2 text-xs"
                    >
                      {[
                        "Planejada",
                        "Em análise",
                        "Aguardando autorização",
                        "Em execução",
                        "Bloqueada",
                        "Concluída",
                        "Cancelada",
                      ].map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>
                  <input
                    type="text"
                    value={missionForm.objective}
                    onChange={(e) => setMissionForm({ ...missionForm, objective: e.target.value })}
                    placeholder="Objetivo da missão"
                    className="w-full bg-[#0B0B0B] border border-[#252525] rounded-lg px-3 py-2 text-xs"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={missionForm.expectedResult}
                      onChange={(e) =>
                        setMissionForm({ ...missionForm, expectedResult: e.target.value })
                      }
                      placeholder="Resultado esperado"
                      className="bg-[#0B0B0B] border border-[#252525] rounded-lg px-3 py-2 text-xs"
                    />
                    <input
                      type="date"
                      value={missionForm.deadline}
                      onChange={(e) => setMissionForm({ ...missionForm, deadline: e.target.value })}
                      className="bg-[#0B0B0B] border border-[#252525] rounded-lg px-3 py-2 text-xs"
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={missionForm.stepsText}
                    onChange={(e) => setMissionForm({ ...missionForm, stepsText: e.target.value })}
                    placeholder="Etapas (uma por linha)..."
                    className="w-full bg-[#0B0B0B] border border-[#252525] rounded-lg px-3 py-2 text-xs"
                  />
                  <button
                    type="submit"
                    className="w-full py-2 rounded-lg bg-[#8B0000] text-[#F2F2F2] text-xs font-semibold"
                  >
                    Criar Missão
                  </button>
                </form>

                <form
                  onSubmit={handleCreateCycle}
                  className="bg-[#151515] border border-[#252525] rounded-xl p-4 space-y-3"
                >
                  <h2 className="text-sm font-bold uppercase tracking-wider">Novo Ciclo Operacional</h2>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      min={1}
                      value={cycleForm.number}
                      onChange={(e) => setCycleForm({ ...cycleForm, number: e.target.value })}
                      placeholder="Número do ciclo"
                      className="bg-[#0B0B0B] border border-[#252525] rounded-lg px-3 py-2 text-xs"
                    />
                    <select
                      value={cycleForm.status}
                      onChange={(e) => setCycleForm({ ...cycleForm, status: e.target.value })}
                      className="bg-[#0B0B0B] border border-[#252525] rounded-lg px-2.5 py-2 text-xs"
                    >
                      {["PLANEJADO", "EXECUTADO", "VALIDADO", "PENDENTE", "BLOQUEADO", "CANCELADO"].map(
                        (st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        )
                      )}
                    </select>
                  </div>
                  <input
                    type="text"
                    value={cycleForm.objective}
                    onChange={(e) => setCycleForm({ ...cycleForm, objective: e.target.value })}
                    placeholder="Objetivo do ciclo *"
                    className="w-full bg-[#0B0B0B] border border-[#252525] rounded-lg px-3 py-2 text-xs"
                  />
                  <input
                    type="text"
                    value={cycleForm.priorities}
                    onChange={(e) => setCycleForm({ ...cycleForm, priorities: e.target.value })}
                    placeholder="Prioridades do ciclo"
                    className="w-full bg-[#0B0B0B] border border-[#252525] rounded-lg px-3 py-2 text-xs"
                  />
                  <textarea
                    rows={2}
                    value={cycleForm.actionsText}
                    onChange={(e) => setCycleForm({ ...cycleForm, actionsText: e.target.value })}
                    placeholder="Ações planejadas (uma por linha)..."
                    className="w-full bg-[#0B0B0B] border border-[#252525] rounded-lg px-3 py-2 text-xs"
                  />
                  <input
                    type="text"
                    value={cycleForm.nextCycleGoal}
                    onChange={(e) => setCycleForm({ ...cycleForm, nextCycleGoal: e.target.value })}
                    placeholder="Meta do próximo ciclo"
                    className="w-full bg-[#0B0B0B] border border-[#252525] rounded-lg px-3 py-2 text-xs"
                  />
                  <button
                    type="submit"
                    className="w-full py-2 rounded-lg bg-[#8B0000] text-[#F2F2F2] text-xs font-semibold"
                  >
                    Criar Ciclo
                  </button>
                </form>
              </div>

              <div className="bg-[#151515] border border-[#252525] rounded-xl p-4 space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-wider">
                  Missões Registradas ({state.missions.length})
                </h3>
                {state.missions.length === 0 ? (
                  <div className="text-xs text-neutral-500 py-4">Nenhuma missão registrada.</div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {state.missions.map((m) => (
                      <div
                        key={m.id}
                        className="bg-[#0B0B0B] border border-[#252525] rounded-xl p-3.5 space-y-2 text-xs"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-neutral-300">
                            {m.id} · {m.projectId}
                          </span>
                          <select
                            value={m.status}
                            onChange={(e) => updateMissionStatus(m.id, e.target.value)}
                            className="bg-[#151515] border border-[#252525] rounded px-2 py-1 text-xs"
                          >
                            {[
                              "Planejada",
                              "Em análise",
                              "Aguardando autorização",
                              "Em execução",
                              "Bloqueada",
                              "Concluída",
                              "Cancelada",
                            ].map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="text-sm font-bold text-[#F2F2F2]">{m.name}</div>
                        {m.objective && <p className="text-neutral-300">{m.objective}</p>}
                        {m.expectedResult && (
                          <div className="text-neutral-400">Resultado esperado: {m.expectedResult}</div>
                        )}
                        {(m.steps || []).length > 0 && (
                          <div className="space-y-1 pt-1 border-t border-[#252525]">
                            {m.steps.map((st) => (
                              <label key={st.id} className="flex items-center gap-2 cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={Boolean(st.done)}
                                  onChange={() => toggleMissionStep(m.id, st.id)}
                                  className="accent-[#8B0000]"
                                />
                                <span className={st.done ? "line-through text-neutral-500" : ""}>
                                  {st.label}
                                </span>
                              </label>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="bg-[#151515] border border-[#252525] rounded-xl p-4 space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-wider">
                  Ciclos Operacionais ({state.cycles.length})
                </h3>
                {state.cycles.length === 0 ? (
                  <div className="text-xs text-neutral-500 py-4">Nenhum ciclo registrado.</div>
                ) : (
                  <div className="space-y-3">
                    {state.cycles.map((c) => (
                      <div
                        key={c.id}
                        className="bg-[#0B0B0B] border border-[#252525] rounded-xl p-4 space-y-2.5 text-xs"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="font-bold text-sm text-[#F2F2F2]">
                            Ciclo #{c.number} · {c.id}
                          </div>
                          <span className="px-2.5 py-0.5 rounded bg-[#252525] text-neutral-200 font-semibold">
                            {c.status}
                          </span>
                        </div>
                        <p className="text-neutral-200">{c.objective}</p>
                        <div className="text-neutral-400">
                          Projetos: {(c.projectIds || []).join(", ")}
                          {c.priorities ? ` · Prioridades: ${c.priorities}` : ""}
                        </div>
                        {(c.actions || []).length > 0 && (
                          <div className="space-y-1.5 pt-2 border-t border-[#252525]">
                            {c.actions.map((act) => (
                              <div
                                key={act.id}
                                className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 bg-[#151515] p-2 rounded border border-[#252525]"
                              >
                                <span>{act.description}</span>
                                <select
                                  value={act.state}
                                  onChange={(e) =>
                                    updateCycleActionState(c.id, act.id, e.target.value)
                                  }
                                  className="bg-[#0B0B0B] border border-[#252525] rounded px-2 py-1 text-xs self-start sm:self-auto"
                                >
                                  {[
                                    "Planejado",
                                    "Executado",
                                    "Validado",
                                    "Pendente",
                                    "Bloqueado",
                                    "Cancelado",
                                  ].map((st) => (
                                    <option key={st} value={st}>
                                      {st}
                                    </option>
                                  ))}
                                </select>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {activeModule === "radar" && (
            <div className="space-y-6">
              <form
                onSubmit={handleAddRadarSignal}
                className="bg-[#151515] border border-[#252525] rounded-xl p-4 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-sm font-bold uppercase tracking-wider">
                    Registrar Sinal no Intelligence Radar
                  </h2>
                  <span className="text-[11px] text-neutral-400">
                    Coleta web externa não integrada; registro manual de sinais e evidências.
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <input
                    type="text"
                    value={radarForm.title}
                    onChange={(e) => setRadarForm({ ...radarForm, title: e.target.value })}
                    placeholder="Título do sinal *"
                    className="sm:col-span-2 bg-[#0B0B0B] border border-[#252525] rounded-lg px-3 py-2 text-xs"
                  />
                  <select
                    value={radarForm.projectId}
                    onChange={(e) => setRadarForm({ ...radarForm, projectId: e.target.value })}
                    className="bg-[#0B0B0B] border border-[#252525] rounded-lg px-2.5 py-2 text-xs"
                  >
                    {state.projects.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.id} · {p.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                  <select
                    value={radarForm.category}
                    onChange={(e) => setRadarForm({ ...radarForm, category: e.target.value })}
                    className="bg-[#0B0B0B] border border-[#252525] rounded-lg px-2.5 py-2 text-xs"
                  >
                    <option value="Industrial">Radar Industrial</option>
                    <option value="Conteúdo">Radar de Conteúdo</option>
                    <option value="Profissional">Radar Profissional</option>
                    <option value="Oportunidades">Radar de Oportunidades</option>
                  </select>
                  <select
                    value={radarForm.urgency}
                    onChange={(e) => setRadarForm({ ...radarForm, urgency: e.target.value })}
                    className="bg-[#0B0B0B] border border-[#252525] rounded-lg px-2.5 py-2 text-xs"
                  >
                    <option value="Baixa">Urgência: Baixa</option>
                    <option value="Média">Urgência: Média</option>
                    <option value="Alta">Urgência: Alta</option>
                    <option value="Crítica">Urgência: Crítica</option>
                  </select>
                  <input
                    type="text"
                    value={radarForm.source}
                    onChange={(e) => setRadarForm({ ...radarForm, source: e.target.value })}
                    placeholder="Fonte"
                    className="bg-[#0B0B0B] border border-[#252525] rounded-lg px-3 py-2 text-xs"
                  />
                  <input
                    type="text"
                    value={radarForm.tagsText}
                    onChange={(e) => setRadarForm({ ...radarForm, tagsText: e.target.value })}
                    placeholder="Tags (separadas por vírgula)"
                    className="bg-[#0B0B0B] border border-[#252525] rounded-lg px-3 py-2 text-xs"
                  />
                </div>

                <div className="grid grid-cols-3 gap-3 bg-[#0B0B0B] border border-[#252525] rounded-lg p-3 text-xs">
                  <div>
                    <label className="block text-neutral-400 mb-1">
                      Relevância: {radarForm.relevance}/100
                    </label>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={radarForm.relevance}
                      onChange={(e) => setRadarForm({ ...radarForm, relevance: e.target.value })}
                      className="w-full accent-[#8B0000]"
                    />
                  </div>
                  <div>
                    <label className="block text-neutral-400 mb-1">
                      Confiança: {radarForm.confidence}/100
                    </label>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={radarForm.confidence}
                      onChange={(e) => setRadarForm({ ...radarForm, confidence: e.target.value })}
                      className="w-full accent-[#8B0000]"
                    />
                  </div>
                  <div>
                    <label className="block text-neutral-400 mb-1">
                      Impacto: {radarForm.impact}/100
                    </label>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={radarForm.impact}
                      onChange={(e) => setRadarForm({ ...radarForm, impact: e.target.value })}
                      className="w-full accent-[#8B0000]"
                    />
                  </div>
                </div>

                <textarea
                  rows={2}
                  value={radarForm.description}
                  onChange={(e) => setRadarForm({ ...radarForm, description: e.target.value })}
                  placeholder="Descrição, evidências e próxima ação..."
                  className="w-full bg-[#0B0B0B] border border-[#252525] rounded-lg px-3 py-2 text-xs"
                />

                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[#8B0000] text-[#F2F2F2] text-xs font-semibold"
                >
                  Adicionar Sinal ao Radar
                </button>
              </form>

              <div className="bg-[#151515] border border-[#252525] rounded-xl p-4 flex flex-wrap items-center gap-2 text-xs">
                <div className="flex items-center gap-1.5 flex-1 min-w-44 bg-[#0B0B0B] border border-[#252525] rounded-lg px-3 py-1.5">
                  <Search className="w-3.5 h-3.5 text-neutral-400" />
                  <input
                    type="text"
                    value={radarSearch}
                    onChange={(e) => setRadarSearch(e.target.value)}
                    placeholder="Buscar sinal..."
                    className="bg-transparent w-full focus:outline-none"
                  />
                </div>
                <select
                  value={radarProjectFilter}
                  onChange={(e) => setRadarProjectFilter(e.target.value)}
                  className="bg-[#0B0B0B] border border-[#252525] rounded-lg px-2.5 py-1.5"
                >
                  <option value="ALL">Todos os projetos</option>
                  {state.projects.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.id}
                    </option>
                  ))}
                </select>
                <select
                  value={radarUrgencyFilter}
                  onChange={(e) => setRadarUrgencyFilter(e.target.value)}
                  className="bg-[#0B0B0B] border border-[#252525] rounded-lg px-2.5 py-1.5"
                >
                  <option value="ALL">Todas urgências</option>
                  <option value="Baixa">Baixa</option>
                  <option value="Média">Média</option>
                  <option value="Alta">Alta</option>
                  <option value="Crítica">Crítica</option>
                </select>
                <button
                  type="button"
                  onClick={() => setShowDiscardedRadar((v) => !v)}
                  className={`px-3 py-1.5 rounded-lg border ${
                    showDiscardedRadar
                      ? "bg-[#8B0000] border-[#8B0000] text-[#F2F2F2]"
                      : "bg-[#0B0B0B] border-[#252525] text-neutral-300"
                  }`}
                >
                  {showDiscardedRadar ? "Exibindo Descartados" : "Ver Descartados"}
                </button>
              </div>

              {filteredRadar.length === 0 ? (
                <div className="bg-[#151515] border border-[#252525] rounded-xl p-6 text-center text-xs text-neutral-400">
                  Nenhum sinal encontrado para o filtro atual.
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredRadar.map((sig) => (
                    <div
                      key={sig.id}
                      className="bg-[#151515] border border-[#252525] rounded-xl p-4 space-y-3 text-xs"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-neutral-300">{sig.id}</span>
                          <span className="px-2 py-0.5 rounded bg-[#252525] text-neutral-200">
                            {sig.category}
                          </span>
                          <span className="px-2 py-0.5 rounded bg-[#252525] text-neutral-200">
                            {sig.projectId} · {getProjectName(sig.projectId)}
                          </span>
                        </div>
                        <span className="px-2.5 py-0.5 rounded bg-[#252525] font-semibold">
                          Urgência: {sig.urgency} · Status: {sig.status}
                        </span>
                      </div>

                      <div className="text-base font-bold text-[#F2F2F2]">{sig.title}</div>
                      {sig.description && <p className="text-neutral-300">{sig.description}</p>}

                      <div className="grid grid-cols-3 gap-2 bg-[#0B0B0B] border border-[#252525] rounded-lg p-2.5 text-[11px]">
                        <div>Relevância: {sig.relevance}/100</div>
                        <div>Confiança: {sig.confidence}/100</div>
                        <div>Impacto: {sig.impact}/100</div>
                      </div>

                      {sig.discardReason && (
                        <div className="bg-[#0B0B0B] border border-[#8B0000]/60 rounded-lg p-2.5 text-neutral-300">
                          Justificativa de descarte: {sig.discardReason}
                        </div>
                      )}

                      {sig.status !== "Descartado" && (
                        <div className="space-y-2 pt-2 border-t border-[#252525]">
                          <div className="flex flex-wrap gap-1.5">
                            {[
                              { key: "task", label: "→ Tarefa" },
                              { key: "mission", label: "→ Missão" },
                              { key: "content", label: "→ Conteúdo" },
                              { key: "track", label: "→ Estudo" },
                              { key: "memory", label: "→ Memória" },
                            ].map((conv) => (
                              <button
                                key={conv.key}
                                type="button"
                                onClick={() => convertRadarSignal(sig, conv.key)}
                                className="px-2.5 py-1.5 rounded-lg bg-[#252525] hover:bg-[#8B0000] text-[#F2F2F2] font-medium transition"
                              >
                                {conv.label}
                              </button>
                            ))}
                          </div>

                          <div className="flex flex-col sm:flex-row gap-2">
                            <input
                              type="text"
                              value={discardReasons[sig.id] || ""}
                              onChange={(e) =>
                                setDiscardReasons((prev) => ({ ...prev, [sig.id]: e.target.value }))
                              }
                              placeholder="Justificativa obrigatória para descartar este sinal..."
                              className="flex-1 bg-[#0B0B0B] border border-[#252525] rounded-lg px-3 py-1.5 text-xs"
                            />
                            <button
                              type="button"
                              onClick={() => handleDiscardSignal(sig)}
                              className="px-3 py-1.5 rounded-lg bg-[#0B0B0B] hover:bg-[#8B0000] border border-[#252525] text-xs font-medium"
                            >
                              Descartar com justificativa
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeModule === "memory" && (
            <div className="space-y-5">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setMemorySubTab("records")}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold ${
                    memorySubTab === "records"
                      ? "bg-[#8B0000] text-[#F2F2F2]"
                      : "bg-[#151515] text-neutral-300 border border-[#252525]"
                  }`}
                >
                  Registros de Memória ({state.memory.length})
                </button>
                <button
                  type="button"
                  onClick={() => setMemorySubTab("documents")}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold ${
                    memorySubTab === "documents"
                      ? "bg-[#8B0000] text-[#F2F2F2]"
                      : "bg-[#151515] text-neutral-300 border border-[#252525]"
                  }`}
                >
                  Documentos & Evidências ({state.documents.length})
                </button>
              </div>

              {memorySubTab === "records" ? (
                <>
                  <form
                    onSubmit={handleAddMemory}
                    className="bg-[#151515] border border-[#252525] rounded-xl p-4 space-y-3"
                  >
                    <h2 className="text-sm font-bold uppercase tracking-wider">
                      Novo Registro em Memory & Knowledge
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <input
                        type="text"
                        value={memoryForm.title}
                        onChange={(e) => setMemoryForm({ ...memoryForm, title: e.target.value })}
                        placeholder="Título *"
                        className="bg-[#0B0B0B] border border-[#252525] rounded-lg px-3 py-2 text-xs"
                      />
                      <select
                        value={memoryForm.category}
                        onChange={(e) => setMemoryForm({ ...memoryForm, category: e.target.value })}
                        className="bg-[#0B0B0B] border border-[#252525] rounded-lg px-2.5 py-2 text-xs"
                      >
                        {[
                          "Contexto Operacional",
                          "Decisões",
                          "Conhecimento Técnico",
                          "Aprendizados",
                          "Registros Operacionais",
                          "Governança",
                          "Processo",
                          "Diagnóstico",
                        ].map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                      <select
                        value={memoryForm.projectId}
                        onChange={(e) => setMemoryForm({ ...memoryForm, projectId: e.target.value })}
                        className="bg-[#0B0B0B] border border-[#252525] rounded-lg px-2.5 py-2 text-xs"
                      >
                        {state.projects.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.id} · {p.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={memoryForm.source}
                        onChange={(e) => setMemoryForm({ ...memoryForm, source: e.target.value })}
                        placeholder="Fonte / Origem"
                        className="bg-[#0B0B0B] border border-[#252525] rounded-lg px-3 py-2 text-xs"
                      />
                      <input
                        type="text"
                        value={memoryForm.tagsText}
                        onChange={(e) => setMemoryForm({ ...memoryForm, tagsText: e.target.value })}
                        placeholder="Tags (separadas por vírgula)"
                        className="bg-[#0B0B0B] border border-[#252525] rounded-lg px-3 py-2 text-xs"
                      />
                    </div>
                    <textarea
                      rows={3}
                      value={memoryForm.content}
                      onChange={(e) => setMemoryForm({ ...memoryForm, content: e.target.value })}
                      placeholder="Conteúdo, decisão, evidência ou aprendizado *"
                      className="w-full bg-[#0B0B0B] border border-[#252525] rounded-lg px-3 py-2 text-xs"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-lg bg-[#8B0000] text-[#F2F2F2] text-xs font-semibold"
                    >
                      Salvar Registro
                    </button>
                  </form>

                  <div className="bg-[#151515] border border-[#252525] rounded-xl p-4 space-y-2.5 text-xs">
                    <div className="flex flex-wrap gap-2">
                      <div className="flex items-center gap-1.5 flex-1 min-w-44 bg-[#0B0B0B] border border-[#252525] rounded-lg px-3 py-1.5">
                        <Search className="w-3.5 h-3.5 text-neutral-400" />
                        <input
                          type="text"
                          value={memorySearch}
                          onChange={(e) => setMemorySearch(e.target.value)}
                          placeholder="Pesquisar título, conteúdo ou tag..."
                          className="bg-transparent w-full focus:outline-none"
                        />
                      </div>
                      <select
                        value={memoryProjectFilter}
                        onChange={(e) => setMemoryProjectFilter(e.target.value)}
                        className="bg-[#0B0B0B] border border-[#252525] rounded-lg px-2.5 py-1.5"
                      >
                        <option value="ALL">Todos os projetos</option>
                        {state.projects.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.id}
                          </option>
                        ))}
                      </select>
                      <select
                        value={memoryCategoryFilter}
                        onChange={(e) => setMemoryCategoryFilter(e.target.value)}
                        className="bg-[#0B0B0B] border border-[#252525] rounded-lg px-2.5 py-1.5"
                      >
                        <option value="ALL">Todas categorias</option>
                        {Array.from(new Set(state.memory.map((m) => m.category))).map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>

                    {allMemoryTags.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5 pt-1">
                        <Tag className="w-3.5 h-3.5 text-neutral-400" />
                        {memoryTagFilter && (
                          <button
                            type="button"
                            onClick={() => setMemoryTagFilter("")}
                            className="px-2 py-0.5 rounded bg-[#8B0000] text-[#F2F2F2]"
                          >
                            Limpar tag: #{memoryTagFilter}
                          </button>
                        )}
                        {allMemoryTags.slice(0, 18).map((tag) => (
                          <button
                            key={tag}
                            type="button"
                            onClick={() => setMemoryTagFilter(tag === memoryTagFilter ? "" : tag)}
                            className={`px-2 py-0.5 rounded border ${
                              memoryTagFilter === tag
                                ? "bg-[#8B0000] border-[#8B0000] text-[#F2F2F2]"
                                : "bg-[#0B0B0B] border-[#252525] text-neutral-300"
                            }`}
                          >
                            #{tag}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {filteredMemory.map((mem) => (
                      <div
                        key={mem.id}
                        className="bg-[#151515] border border-[#252525] rounded-xl p-4 space-y-2 text-xs"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-neutral-400">
                            {mem.id} · {mem.projectId} · {mem.category}
                          </span>
                          <button
                            type="button"
                            onClick={() => cycleMemoryValidation(mem.id)}
                            className="px-2 py-0.5 rounded bg-[#252525] hover:bg-[#333] text-neutral-200"
                          >
                            {mem.validationStatus || "Em análise"}
                          </button>
                        </div>
                        <div className="text-sm font-bold text-[#F2F2F2]">{mem.title}</div>
                        <p className="text-neutral-300 whitespace-pre-line">{mem.content}</p>
                        {(mem.tags || []).length > 0 && (
                          <div className="flex flex-wrap gap-1 pt-1">
                            {mem.tags.map((t, i) => (
                              <span
                                key={i}
                                className="px-2 py-0.5 rounded bg-[#0B0B0B] border border-[#252525] text-neutral-400 text-[11px]"
                              >
                                #{t}
                              </span>
                            ))}
                          </div>
                        )}
                        <div className="flex items-center justify-between pt-1 text-[11px] text-neutral-500">
                          <span>{mem.source || mem.date}</span>
                          <button
                            type="button"
                            onClick={() => requestDeleteMemory(mem)}
                            className="text-neutral-400 hover:text-[#F2F2F2]"
                          >
                            Excluir
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <div className="space-y-4">
                  <form
                    onSubmit={handleAddDocument}
                    className="bg-[#151515] border border-[#252525] rounded-xl p-4 space-y-3"
                  >
                    <h2 className="text-sm font-bold uppercase tracking-wider">
                      Registrar Documento / Referência / Evidência
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <input
                        type="text"
                        value={docForm.title}
                        onChange={(e) => setDocForm({ ...docForm, title: e.target.value })}
                        placeholder="Título do documento *"
                        className="bg-[#0B0B0B] border border-[#252525] rounded-lg px-3 py-2 text-xs"
                      />
                      <select
                        value={docForm.projectId}
                        onChange={(e) => setDocForm({ ...docForm, projectId: e.target.value })}
                        className="bg-[#0B0B0B] border border-[#252525] rounded-lg px-2.5 py-2 text-xs"
                      >
                        {state.projects.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.id} · {p.name}
                          </option>
                        ))}
                      </select>
                      <input
                        type="text"
                        value={docForm.fileRef}
                        onChange={(e) => setDocForm({ ...docForm, fileRef: e.target.value })}
                        placeholder="Referência local / link / código"
                        className="bg-[#0B0B0B] border border-[#252525] rounded-lg px-3 py-2 text-xs"
                      />
                    </div>
                    <textarea
                      rows={2}
                      value={docForm.summary}
                      onChange={(e) => setDocForm({ ...docForm, summary: e.target.value })}
                      placeholder="Resumo / evidência..."
                      className="w-full bg-[#0B0B0B] border border-[#252525] rounded-lg px-3 py-2 text-xs"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-lg bg-[#8B0000] text-[#F2F2F2] text-xs font-semibold"
                    >
                      Registrar Documento
                    </button>
                  </form>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {state.documents.map((doc) => (
                      <div
                        key={doc.id}
                        className="bg-[#151515] border border-[#252525] rounded-xl p-4 space-y-1.5 text-xs"
                      >
                        <div className="text-neutral-400">
                          {doc.id} · {doc.projectId} · {doc.date}
                        </div>
                        <div className="text-sm font-bold text-[#F2F2F2]">{doc.title}</div>
                        {doc.summary && <p className="text-neutral-300">{doc.summary}</p>}
                        {doc.fileRef && (
                          <div className="text-neutral-400">Ref: {doc.fileRef}</div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeModule === "content-studio" && (
            <div className="space-y-6">
              <form
                onSubmit={handleAddContent}
                className="bg-[#151515] border border-[#252525] rounded-xl p-4 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-sm font-bold uppercase tracking-wider">
                    Content Studio — Produção Integrada
                  </h2>
                  <span className="text-[11px] text-neutral-400">
                    Prompts/roteiros não geram mídia automaticamente; publicação exige confirmação.
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <input
                    type="text"
                    value={contentForm.topic}
                    onChange={(e) => setContentForm({ ...contentForm, topic: e.target.value })}
                    placeholder="Tema ou ideia *"
                    className="bg-[#0B0B0B] border border-[#252525] rounded-lg px-3 py-2 text-xs"
                  />
                  <select
                    value={contentForm.platform}
                    onChange={(e) => {
                      const plat = e.target.value;
                      const projMap = {
                        "LinkedIn Industrial": "PROJ-01",
                        "TikTok Profissional": "PROJ-02",
                        "Instagram Profissional": "PROJ-03",
                        "Instagram Pessoal": "PROJ-04",
                      };
                      setContentForm({
                        ...contentForm,
                        platform: plat,
                        projectId: projMap[plat] || "PROJ-01",
                      });
                    }}
                    className="bg-[#0B0B0B] border border-[#252525] rounded-lg px-2.5 py-2 text-xs"
                  >
                    <option value="LinkedIn Industrial">LinkedIn Industrial</option>
                    <option value="TikTok Profissional">TikTok Profissional</option>
                    <option value="Instagram Profissional">Instagram Profissional</option>
                    <option value="Instagram Pessoal">Instagram Pessoal</option>
                  </select>
                  <select
                    value={contentForm.stage}
                    onChange={(e) => setContentForm({ ...contentForm, stage: e.target.value })}
                    className="bg-[#0B0B0B] border border-[#252525] rounded-lg px-2.5 py-2 text-xs"
                  >
                    {[
                      "TEMA",
                      "PESQUISA",
                      "ANÁLISE",
                      "ESTRATÉGIA",
                      "PRODUÇÃO",
                      "REVISÃO",
                      "APROVAÇÃO",
                      "PUBLICAÇÃO",
                      "RESULTADO",
                      "APRENDIZADO",
                    ].map((st) => (
                      <option key={st} value={st}>
                        Etapa: {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={contentForm.hook}
                    onChange={(e) => setContentForm({ ...contentForm, hook: e.target.value })}
                    placeholder="Gancho / abertura"
                    className="bg-[#0B0B0B] border border-[#252525] rounded-lg px-3 py-2 text-xs"
                  />
                  <input
                    type="text"
                    value={contentForm.cta}
                    onChange={(e) => setContentForm({ ...contentForm, cta: e.target.value })}
                    placeholder="CTA"
                    className="bg-[#0B0B0B] border border-[#252525] rounded-lg px-3 py-2 text-xs"
                  />
                </div>

                <textarea
                  rows={3}
                  value={contentForm.body}
                  onChange={(e) => setContentForm({ ...contentForm, body: e.target.value })}
                  placeholder="Desenvolvimento / roteiro / análise..."
                  className="w-full bg-[#0B0B0B] border border-[#252525] rounded-lg px-3 py-2 text-xs"
                />

                {contentForm.platform === "TikTok Profissional" && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 bg-[#0B0B0B] border border-[#252525] rounded-lg p-3 text-xs">
                    <div className="sm:col-span-2 text-neutral-300 font-semibold">
                      Referência TikTok Profissional: Preto (#0B0B0B), Branco (#F2F2F2) e Amarelo (#FACC15) · Vertical 9:16 · Área central segura
                    </div>
                    <input
                      type="text"
                      value={contentForm.narration}
                      onChange={(e) => setContentForm({ ...contentForm, narration: e.target.value })}
                      placeholder="Narração"
                      className="bg-[#151515] border border-[#252525] rounded px-2.5 py-1.5"
                    />
                    <input
                      type="text"
                      value={contentForm.scenes}
                      onChange={(e) => setContentForm({ ...contentForm, scenes: e.target.value })}
                      placeholder="Sequência de cenas / textos na tela"
                      className="bg-[#151515] border border-[#252525] rounded px-2.5 py-1.5"
                    />
                  </div>
                )}

                {contentForm.platform === "Instagram Profissional" && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 bg-[#0B0B0B] border border-[#252525] rounded-lg p-3 text-xs">
                    <input
                      type="text"
                      value={contentForm.reelsOutline}
                      onChange={(e) => setContentForm({ ...contentForm, reelsOutline: e.target.value })}
                      placeholder="Reels"
                      className="bg-[#151515] border border-[#252525] rounded px-2.5 py-1.5"
                    />
                    <input
                      type="text"
                      value={contentForm.carouselOutline}
                      onChange={(e) =>
                        setContentForm({ ...contentForm, carouselOutline: e.target.value })
                      }
                      placeholder="Carrossel"
                      className="bg-[#151515] border border-[#252525] rounded px-2.5 py-1.5"
                    />
                    <input
                      type="text"
                      value={contentForm.storiesOutline}
                      onChange={(e) =>
                        setContentForm({ ...contentForm, storiesOutline: e.target.value })
                      }
                      placeholder="Stories"
                      className="bg-[#151515] border border-[#252525] rounded px-2.5 py-1.5"
                    />
                  </div>
                )}

                {contentForm.platform === "Instagram Pessoal" && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 bg-[#0B0B0B] border border-[#252525] rounded-lg p-3 text-xs">
                    <input
                      type="text"
                      value={contentForm.facts}
                      onChange={(e) => setContentForm({ ...contentForm, facts: e.target.value })}
                      placeholder="Fatos verificáveis"
                      className="bg-[#151515] border border-[#252525] rounded px-2.5 py-1.5"
                    />
                    <input
                      type="text"
                      value={contentForm.argumentation}
                      onChange={(e) =>
                        setContentForm({ ...contentForm, argumentation: e.target.value })
                      }
                      placeholder="Argumentação / reflexão / posicionamento"
                      className="bg-[#151515] border border-[#252525] rounded px-2.5 py-1.5"
                    />
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={contentForm.mediaPrompt}
                    onChange={(e) => setContentForm({ ...contentForm, mediaPrompt: e.target.value })}
                    placeholder="Prompt de imagem (apenas texto/instrução)"
                    className="bg-[#0B0B0B] border border-[#252525] rounded-lg px-3 py-2 text-xs"
                  />
                  <input
                    type="text"
                    value={contentForm.repurposeNotes}
                    onChange={(e) =>
                      setContentForm({ ...contentForm, repurposeNotes: e.target.value })
                    }
                    placeholder="Adaptação / reaproveitamento entre canais"
                    className="bg-[#0B0B0B] border border-[#252525] rounded-lg px-3 py-2 text-xs"
                  />
                </div>

                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[#8B0000] text-[#F2F2F2] text-xs font-semibold"
                >
                  Salvar Peça no Content Studio
                </button>
              </form>

              <div className="flex flex-wrap gap-2 text-xs">
                {[
                  "ALL",
                  "LinkedIn Industrial",
                  "TikTok Profissional",
                  "Instagram Profissional",
                  "Instagram Pessoal",
                ].map((plat) => (
                  <button
                    key={plat}
                    type="button"
                    onClick={() => setContentPlatformFilter(plat)}
                    className={`px-3 py-1.5 rounded-lg border ${
                      contentPlatformFilter === plat
                        ? "bg-[#8B0000] border-[#8B0000] text-[#F2F2F2]"
                        : "bg-[#151515] border-[#252525] text-neutral-300"
                    }`}
                  >
                    {plat === "ALL" ? "Todas as plataformas" : plat}
                  </button>
                ))}
              </div>

              <div className="space-y-3">
                {filteredContent.map((item) => (
                  <div
                    key={item.id}
                    className="bg-[#151515] border border-[#252525] rounded-xl p-4 space-y-2.5 text-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold text-neutral-300">
                        {item.id} · {item.platform} ({item.projectId})
                      </span>
                      <div className="flex items-center gap-2">
                        <select
                          value={item.stage}
                          onChange={(e) => updateContentStage(item.id, e.target.value)}
                          className="bg-[#0B0B0B] border border-[#252525] rounded px-2 py-1 text-xs"
                        >
                          {[
                            "TEMA",
                            "PESQUISA",
                            "ANÁLISE",
                            "ESTRATÉGIA",
                            "PRODUÇÃO",
                            "REVISÃO",
                            "APROVAÇÃO",
                            "PUBLICAÇÃO",
                            "RESULTADO",
                            "APRENDIZADO",
                          ].map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                        {item.publishedConfirmed ? (
                          <span className="px-2.5 py-1 rounded bg-[#252525] text-[#F2F2F2] font-semibold">
                            Publicação confirmada
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => confirmContentPublication(item)}
                            className="px-2.5 py-1 rounded bg-[#252525] hover:bg-[#8B0000] text-[#F2F2F2]"
                          >
                            Confirmar publicação
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="text-sm font-bold text-[#F2F2F2]">{item.topic}</div>
                    {item.hook && <div className="text-neutral-300">Gancho: {item.hook}</div>}
                    {item.body && <p className="text-neutral-300 whitespace-pre-line">{item.body}</p>}
                    {item.mediaPrompt && (
                      <div className="bg-[#0B0B0B] border border-[#252525] rounded p-2 text-neutral-400">
                        Prompt de mídia (não gerada automaticamente): {item.mediaPrompt}
                      </div>
                    )}

                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-1">
                      {[
                        { key: "reach", label: "Alcance" },
                        { key: "engagement", label: "Engajamento" },
                        { key: "shares", label: "Compartilhamentos" },
                        { key: "saves", label: "Salvamentos" },
                        { key: "growth", label: "Crescimento" },
                      ].map((m) => (
                        <input
                          key={m.key}
                          type="text"
                          value={item.metrics?.[m.key] ?? ""}
                          onChange={(e) => updateContentMetric(item.id, m.key, e.target.value)}
                          placeholder={m.label}
                          className="bg-[#0B0B0B] border border-[#252525] rounded px-2 py-1 text-[11px]"
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeModule === "development" && (
            <div className="space-y-6">
              <form
                onSubmit={handleAddTrack}
                className="bg-[#151515] border border-[#252525] rounded-xl p-4 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-sm font-bold uppercase tracking-wider">
                    Nova Trilha — Desenvolvimento Profissional Industrial (PROJ-05)
                  </h2>
                  <span className="text-[11px] text-neutral-400">
                    Ciclo: ESTUDAR → COMPREENDER → ANALISAR → APLICAR → REGISTRAR → AVALIAR → APERFEIÇOAR
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <input
                    type="text"
                    value={trackForm.title}
                    onChange={(e) => setTrackForm({ ...trackForm, title: e.target.value })}
                    placeholder="Título da trilha *"
                    className="bg-[#0B0B0B] border border-[#252525] rounded-lg px-3 py-2 text-xs"
                  />
                  <input
                    type="text"
                    value={trackForm.area}
                    onChange={(e) => setTrackForm({ ...trackForm, area: e.target.value })}
                    placeholder="Área (ex.: Sopro por extrusão, PEAD/PAD, parison)"
                    className="bg-[#0B0B0B] border border-[#252525] rounded-lg px-3 py-2 text-xs"
                  />
                  <select
                    value={trackForm.stage}
                    onChange={(e) => setTrackForm({ ...trackForm, stage: e.target.value })}
                    className="bg-[#0B0B0B] border border-[#252525] rounded-lg px-2.5 py-2 text-xs"
                  >
                    {[
                      "ESTUDAR",
                      "COMPREENDER",
                      "ANALISAR",
                      "APLICAR",
                      "REGISTRAR",
                      "AVALIAR",
                      "APERFEIÇOAR",
                    ].map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#0B0B0B] border border-[#252525] rounded-lg p-3 text-xs">
                  <div>
                    <label className="block text-neutral-400 mb-1">
                      Progresso Teórico: {trackForm.theoryProgress}%
                    </label>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={trackForm.theoryProgress}
                      onChange={(e) => setTrackForm({ ...trackForm, theoryProgress: e.target.value })}
                      className="w-full accent-[#8B0000]"
                    />
                  </div>
                  <div>
                    <label className="block text-neutral-400 mb-1">
                      Aplicação Prática Comprovada: {trackForm.practicalProgress}%
                    </label>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={trackForm.practicalProgress}
                      onChange={(e) =>
                        setTrackForm({ ...trackForm, practicalProgress: e.target.value })
                      }
                      className="w-full accent-[#8B0000]"
                    />
                  </div>
                </div>

                <textarea
                  rows={2}
                  value={trackForm.objective}
                  onChange={(e) => setTrackForm({ ...trackForm, objective: e.target.value })}
                  placeholder="Objetivo e competência..."
                  className="w-full bg-[#0B0B0B] border border-[#252525] rounded-lg px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  value={trackForm.evidence}
                  onChange={(e) => setTrackForm({ ...trackForm, evidence: e.target.value })}
                  placeholder="Evidência prática registrada (necessária para validar aplicação prática)"
                  className="w-full bg-[#0B0B0B] border border-[#252525] rounded-lg px-3 py-2 text-xs"
                />

                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[#8B0000] text-[#F2F2F2] text-xs font-semibold"
                >
                  Adicionar Trilha
                </button>
              </form>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {state.tracks.map((tr) => {
                  const hasEvidence = Boolean((tr.evidence || "").trim());
                  return (
                    <div
                      key={tr.id}
                      className="bg-[#151515] border border-[#252525] rounded-xl p-4 space-y-2.5 text-xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-neutral-400">
                          {tr.id} · {tr.area}
                        </span>
                        <select
                          value={tr.stage}
                          onChange={(e) => updateTrackStage(tr.id, e.target.value)}
                          className="bg-[#0B0B0B] border border-[#252525] rounded px-2 py-1 text-xs"
                        >
                          {[
                            "ESTUDAR",
                            "COMPREENDER",
                            "ANALISAR",
                            "APLICAR",
                            "REGISTRAR",
                            "AVALIAR",
                            "APERFEIÇOAR",
                          ].map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="text-sm font-bold text-[#F2F2F2]">{tr.title}</div>
                      {tr.objective && <p className="text-neutral-300">{tr.objective}</p>}
                      <div className="space-y-1.5 bg-[#0B0B0B] border border-[#252525] rounded-lg p-2.5">
                        <div>Teoria: {tr.theoryProgress || 0}%</div>
                        <div>
                          Prática: {tr.practicalProgress || 0}% ·{" "}
                          <span className={hasEvidence ? "text-neutral-200" : "text-neutral-500"}>
                            {hasEvidence ? "Evidência informada" : "Sem evidência prática registrada"}
                          </span>
                        </div>
                      </div>
                      {tr.evidence && (
                        <div className="text-[11px] text-neutral-400">Evidência: {tr.evidence}</div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeModule === "performance" && (
            <div className="space-y-4">
              <div className="bg-[#151515] border border-[#252525] rounded-xl p-4">
                <h2 className="text-sm font-bold uppercase tracking-wider">
                  Performance — Indicadores Derivados de Registros Reais
                </h2>
                <p className="text-xs text-neutral-400 mt-1">
                  Apenas dados existentes na aplicação são exibidos. Nenhuma métrica fictícia é gerada.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="bg-[#151515] border border-[#252525] rounded-xl p-4 space-y-2">
                  <div className="font-bold text-sm">Projetos & Execução</div>
                  <div>Projetos ativos: {metrics.activeProjects}</div>
                  <div>
                    Tarefas: {metrics.completedTasks} concluídas / {metrics.pendingTasks} pendentes (
                    {metrics.totalTasks} total)
                  </div>
                  <div>
                    Missões: {metrics.completedMissions} concluídas / {metrics.activeMissions} ativas /{" "}
                    {metrics.blockedMissions} bloqueadas ({metrics.totalMissions} total)
                  </div>
                  <div>Ciclos operacionais registrados: {metrics.totalCycles}</div>
                </div>

                <div className="bg-[#151515] border border-[#252525] rounded-xl p-4 space-y-2">
                  <div className="font-bold text-sm">Content Studio & Development</div>
                  <div>Peças no Content Studio: {metrics.totalContent}</div>
                  <div>
                    Publicações confirmadas: {metrics.publishedContent} · Pendentes:{" "}
                    {metrics.pendingContent}
                  </div>
                  <div>Trilhas de desenvolvimento: {metrics.totalTracks}</div>
                  <div>
                    Trilhas com prática &gt; 0% e evidência registrada:{" "}
                    {metrics.validatedPracticalTracks}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeModule === "governance" && (
            <div className="space-y-6">
              <div className="bg-[#151515] border border-[#252525] rounded-xl p-5 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-[#252525] pb-3">
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-neutral-400">
                      Alimentação Controlada
                    </span>
                    <h2 className="text-base font-bold text-[#F2F2F2] flex items-center gap-2">
                      <FileJson className="w-4 h-4 text-[#8B0000]" />
                      <span>KNOWLEDGE INITIALIZATION</span>
                    </h2>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="px-3 py-1.5 rounded-lg bg-[#252525] hover:bg-[#333] text-xs font-medium cursor-pointer flex items-center gap-1.5">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Carregar .JSON</span>
                      <input
                        type="file"
                        accept=".json,application/json"
                        onChange={handleUploadPackageFile}
                        className="hidden"
                      />
                    </label>
                    <button
                      type="button"
                      onClick={handleExportFullBackup}
                      className="px-3 py-1.5 rounded-lg bg-[#252525] hover:bg-[#333] text-xs font-medium flex items-center gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Exportar Backup JSON</span>
                    </button>
                  </div>
                </div>

                <div className="text-xs text-neutral-400">
                  Pacote preparado: <strong className="text-neutral-200">{state.stagedPackageName}</strong>
                </div>

                <textarea
                  rows={10}
                  value={state.stagedPackageText}
                  onChange={(e) => {
                    const val = e.target.value;
                    setState((prev) => ({ ...prev, stagedPackageText: val }));
                    setAuditReport(null);
                  }}
                  className="w-full bg-[#0B0B0B] border border-[#252525] rounded-lg p-3 text-xs font-mono text-neutral-200 focus:outline-none focus:border-[#8B0000]"
                />

                <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="text-neutral-400">Em caso de conflito:</span>
                    <select
                      value={conflictPolicy}
                      onChange={(e) => setConflictPolicy(e.target.value)}
                      className="bg-[#0B0B0B] border border-[#252525] rounded-lg px-2.5 py-1.5"
                    >
                      <option value="preserve">Preservar registros existentes</option>
                      <option value="overwrite">Atualizar registros conflitantes</option>
                    </select>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={handleAuditStagedPackage}
                      className="px-4 py-2 rounded-lg bg-[#252525] hover:bg-[#333] text-[#F2F2F2] font-semibold flex items-center gap-1.5"
                    >
                      <ClipboardCheck className="w-3.5 h-3.5" />
                      <span>1. Verificar & Auditar Pacote</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleConfirmImportPackage}
                      disabled={!auditReport?.ok}
                      className={`px-4 py-2 rounded-lg text-xs font-semibold ${
                        auditReport?.ok
                          ? "bg-[#8B0000] text-[#F2F2F2] hover:opacity-90"
                          : "bg-[#252525] text-neutral-500 cursor-not-allowed"
                      }`}
                    >
                      2. Confirmar & Executar Importação Controlada
                    </button>
                  </div>
                </div>

                {auditReport && (
                  <div className="bg-[#0B0B0B] border border-[#252525] rounded-xl p-4 space-y-2 text-xs">
                    <div className="font-bold text-[#F2F2F2]">
                      Resultado da Auditoria:{" "}
                      {auditReport.ok ? "APROVADO PARA IMPORTAÇÃO" : "BLOQUEADO / INVÁLIDO"}
                    </div>

                    {auditReport.errors?.map((err, i) => (
                      <div key={i} className="text-red-400">
                        • {err}
                      </div>
                    ))}

                    {auditReport.warnings?.map((w, i) => (
                      <div key={i} className="text-neutral-400">
                        • {w}
                      </div>
                    ))}

                    {auditReport.ok && auditReport.newCounts && (
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                        {Object.entries(auditReport.newCounts).map(([label, count]) => (
                          <div
                            key={label}
                            className="bg-[#151515] border border-[#252525] rounded p-2"
                          >
                            <div className="text-neutral-400">{label}</div>
                            <div className="font-bold text-[#F2F2F2]">
                              +{count} novos · {auditReport.conflictCounts?.[label] || 0} conflitos
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {(state.importHistory || []).length > 0 && (
                  <div className="space-y-1.5 pt-2 border-t border-[#252525] text-xs">
                    <div className="font-semibold text-neutral-300">Histórico de Importações</div>
                    {state.importHistory.map((h) => (
                      <div
                        key={h.id}
                        className="bg-[#0B0B0B] border border-[#252525] rounded p-2.5 flex flex-wrap items-center justify-between gap-2"
                      >
                        <span>
                          {h.date} · <strong>{h.source}</strong> (política: {h.policy})
                        </span>
                        <span className="text-neutral-400">{h.id}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="bg-[#151515] border border-[#252525] rounded-xl p-5 space-y-2 text-xs">
                <h3 className="text-sm font-bold uppercase tracking-wider">
                  Transparência & Limitações Operacionais
                </h3>
                <ul className="list-disc list-inside space-y-1 text-neutral-300">
                  <li>Persistência local no navegador via <code>localStorage</code>; não há sincronização automática entre dispositivos.</li>
                  <li>Nenhuma API externa de IA, busca web/radar automatizado ou geração real de mídia está conectada.</li>
                  <li>Exclusões de tarefas/memória e confirmações de publicação exigem confirmação explícita.</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </main>

      <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-[#151515] border-t border-[#252525] grid grid-cols-5 text-[10px]">
        {[
          MODULES[0],
          MODULES[1],
          MODULES[3],
          MODULES[4],
          MODULES[5],
        ].map((mod) => {
          const Icon = mod.icon;
          const active = activeModule === mod.id;
          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => setActiveModule(mod.id)}
              className={`py-2 flex flex-col items-center justify-center gap-0.5 ${
                active ? "text-[#F2F2F2] bg-[#8B0000]" : "text-neutral-400"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{mod.short}</span>
            </button>
          );
        })}
      </nav>

      {confirmModal && (
        <div className="fixed inset-0 z-50 bg-[#0B0B0B]/85 flex items-center justify-center p-4">
          <div className="bg-[#151515] border border-[#252525] rounded-xl max-w-md w-full p-5 space-y-4">
            <h3 className="text-base font-bold text-[#F2F2F2]">{confirmModal.title}</h3>
            <p className="text-xs sm:text-sm text-neutral-300">{confirmModal.message}</p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmModal(null)}
                className="px-4 py-2 rounded-lg bg-[#252525] text-xs font-medium"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={confirmModal.onConfirm}
                className="px-4 py-2 rounded-lg bg-[#8B0000] text-[#F2F2F2] text-xs font-semibold"
              >
                Confirmar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <CommandCenterApp />
    </ErrorBoundary>
  );
}
