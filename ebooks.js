/* Catálogo dos e-books.
   Para incluir um e-book novo: crie a pasta dele na raiz (com capa.webp em pé, 500 x 705)
   e acrescente um bloco nesta lista. A página central monta os cartões a partir daqui. */
window.EBOOKS = [
  {
    slug: 'skills-produtividade-ia',
    titulo: 'Skills de Produtividade com IA',
    subtitulo: 'O guia completo do ChatGPT e do Claude, do zero ao avançado',
    resumo: 'Aprenda a criar, testar e usar skills: instruções salvas que fazem a IA trabalhar do seu jeito, sempre no mesmo padrão. Traz 31 skills prontas para copiar, uma trilha por nível e capítulos sobre como gastar menos e proteger seus dados.',
    tema: 'ChatGPT + Claude',
    capa: 'skills-produtividade-ia/capa.webp',
    fatos: ['232 páginas', '31 skills prontas', '4 bônus'],
    preco: 'R$ 97',
    precoDe: 'R$ 147',
    selo: 'Lançamento',
    pagina: 'https://skill-produtividade-ia.vercel.app'
  },
  {
    slug: 'skills-ia-em-1-hora',
    titulo: 'Skills de IA em 1 Hora',
    subtitulo: 'O guia rápido para colocar o ChatGPT e o Claude para trabalhar do seu jeito',
    resumo: 'Em mais ou menos uma hora, instale 5 skills prontas e escreva a sua primeira, para a tarefa que mais se repete na sua semana. Passo a passo no ChatGPT e no Claude, sem programar.',
    tema: 'Guia rápido · ChatGPT + Claude',
    capa: 'skills-ia-em-1-hora/capa.webp',
    fatos: ['42 páginas', '5 skills prontas', 'Modelo para copiar'],
    preco: 'R$ 37',
    selo: 'Novo',
    pagina: '/skills-ia-em-1-hora/'
  },
  {
    slug: 'curriculo-linkedin-ti',
    titulo: 'Currículo e LinkedIn com IA para TI',
    subtitulo: 'O método prático para ser encontrado pelas vagas certas de tecnologia',
    resumo: 'Use o ChatGPT, o Claude ou o Gemini para montar um currículo que passa na triagem, adaptar para cada vaga em 15 minutos e reformar o LinkedIn para a busca dos recrutadores, sem inventar nada.',
    tema: 'Carreira em TI · Currículo + LinkedIn',
    capa: 'curriculo-linkedin-ti/capa.webp',
    fatos: ['72 páginas', '30 prompts prontos', 'Plano de 7 dias'],
    preco: 'R$ 47',
    selo: 'Novo',
    pagina: '/curriculo-linkedin-ti/'
  },
  {
    slug: 'entrevista-vaga-dev',
    titulo: 'Entrevista Técnica e Primeira Vaga Dev com IA',
    subtitulo: 'Do currículo à proposta, com a IA de mentora',
    resumo: 'Um roteiro de 30 dias para estudar o que as vagas júnior pedem, treinar cada etapa do processo e simular entrevistas técnicas com o ChatGPT, o Claude ou o Gemini, usando a IA para treinar e não para trapacear.',
    tema: 'Carreira dev · Primeira vaga',
    capa: 'entrevista-vaga-dev/capa.webp',
    fatos: ['115 páginas', '10 simulações', '50 prompts prontos'],
    preco: 'R$ 47',
    selo: 'Novo',
    pagina: '/entrevista-vaga-dev/'
  }
];
