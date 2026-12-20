export interface Project {
  id: number
  title: string
  description: string[]
  image: string
  imageAlt: string
  video?: string
  liveUrl?: string
  githubUrl?: string
  tags: string[]
  gradient: string
}

export const projectsData: Project[] = [
  {
    id: 1,
    title: "Dashboard de Vendas: Receita, Lucro e Tendências",
    description: [
    ],
    image: "/images/vid1.mp4",
    imageAlt: "Project 1 preview video",
    video: "/images/vid1.mp4",
    githubUrl: "https://github.com/anderson-pixel/dashboard-vendas-powerbi-sql",
    tags: ["Dashboard", "Power BI", "SQL", "Dax"],
    gradient: "from-emerald-500 to-cyan-500"
  },

  {
    id: 2,
    title: "Gestão de Viagens por Destino e Ano",
    description: [
    ],
    image: "/images/vid2.mp4",
    imageAlt: "Project 2 preview video",
    video: "/images/vid2.mp4",
    githubUrl: "https://github.com/anderson-pixel/custo_de_viagens",
    tags: ["Excel", "Dashboard"],
    gradient: "from-cyan-500 to-blue-500"
  },

  {
    id: 3,
    title: "Análise Salarial de Programadores Brasileiros 2021-2026",
    description: [
    ],
    image: "/images/vid3.mp4",
    imageAlt: "Project 3 preview video",
    video: "/images/vid3.mp4",
    liveUrl: "https://tech-salary-insights-three.vercel.app/",
    githubUrl: "https://github.com/anderson-pixel/Tech-Salary-Insights",
    tags: ["Análise de Dados", "Visualização, Dashboard", "IA"],
    gradient: "from-pink-500 to-rose-500"
  }
]
