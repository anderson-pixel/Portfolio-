export interface PersonalData {
  personal: {
    firstName: string
    lastName: string
    fullName: string
    jobTitle: string
    email: string
    greeting: string
  }
  about: {
    paragraphs: string[]
    stats: Array<{
      icon: string
      label: string
      sublabel: string
    }>
  }
  contact: {
    heading: string
    subheading: string
    email: string
    emailButtonText: string
    socialLinks: Array<{
      name: string
      icon: string
      url: string
      color: string
    }>
  }
  projects: {
    heading: string
    subheading: string
  }
  navigation: {
    items: Array<{
      label: string
      href: string
    }>
  }
  metadata: {
    title: string
    description: string
    keywords: string[]
    openGraph: {
      title: string
      description: string
      type: string
    }
  }
  cta: {
    primary: {
      text: string
      href: string
    }
    secondary: {
      text: string
      href: string
    }
  }
  footer: {
    showScrollToTop: boolean
  }
}

export const personalInfo: PersonalData = {
  personal: {
    firstName: 'Anderson',
    lastName: 'Pereira Braga',
    fullName: 'Anderson Pereira Braga',
    jobTitle: 'Analista de Dados & Business Intelligence',
    email: 'anderson.ap133@gmail.com',
    greeting: 'Olá, meu nome é',
  },
  about: {
    paragraphs: [
      'Sou estudante de Análise e Desenvolvimento de Sistemas, com foco em Análise de Dados e Business Intelligence',
      'Tenho experiência com SQL, Python (Pandas), Excel (Power Query e Tabelas Dinâmicas) e Power BI (DAX), aplicando essas ferramentas na limpeza, modelagem, análise e visualização de dados.',
      'Gosto de transformar conjuntos de dados brutos em painéis interativos e ferramentas práticas, com experiencia em fluxos de trabalho e inglês fluente.',
    ],
    stats: [
      {
        icon: 'Database',
        label: 'SQL & Dados',
        sublabel: 'Consultas, limpeza e modelagem',
      },
      {
        icon: 'ChartNoAxesColumn',
        label: 'Power BI',
        sublabel: 'DAX, coortes e painéis',
      },
      {
        icon: 'Code',
        label: 'Python',
        sublabel: 'Pandas, Numpy, scraping',
      },
      {
        icon: 'FileSpreadsheet',
        label: 'Excel',
        sublabel: 'Analise, Organização, Calculos',
      },
    ],
  },
  projects: {
    heading: 'Projetos em Destaque',
    subheading: 'Uma seleção de projetos que apresentam meu trabalho e minhas habilidades',
  },
  contact: {
    heading: 'Entre em Contato',
    subheading: 'Tem um projeto, ideia ou oportunidade? Fique à vontade para me chamar.',
    email: 'anderson.ap133@gmail.com',
    emailButtonText: 'Envie um e-mail',
    socialLinks: [
      {
        name: 'LinkedIn',
        icon: 'Linkedin',
        url: 'https://www.linkedin.com/in/anderson-pereira-092000387/',
        color: 'hover:text-blue-500',
      },
      {
        name: 'GitHub',
        icon: 'Github',
        url: 'https://github.com/anderson-pixel',
        color: 'hover:text-purple-500',
      },
    ],
  },
  navigation: {
    items: [
      { label: 'Início', href: '#home' },
      { label: 'Sobre', href: '#about' },
      { label: 'Projetos', href: '#projects' },
      { label: 'Contato', href: '#contact' },
    ],
  },
  cta: {
    primary: {
      text: 'Ver Meus Projetos',
      href: '#projects',
    },
    secondary: {
      text: 'Entre em Contato',
      href: '#contact',
    },
  },
  metadata: {
    title: 'Anderson Pereira Braga | Analista de Dados & BI',
    description:
      'Portfólio de Análise de Dados e Business Intelligence com projetos de SQL, Python, Power BI e web de Anderson Pereira Braga.',
    keywords: [
      'Anderson Pereira Braga',
      'Analista de Dados',
      'Business Intelligence',
      'SQL',
      'Python',
      'Power BI',
    ],
    openGraph: {
      title: 'Anderson Pereira Braga | Portfólio',
      description: 'Projetos, habilidades e experiências',
      type: 'website',
    },
  },
  footer: {
    showScrollToTop: true,
  },
}
