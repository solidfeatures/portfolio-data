"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"

export default function Home() {
  const [isDark, setIsDark] = useState(false)
  const [activeSection, setActiveSection] = useState("")
  const [language, setLanguage] = useState<"pt" | "en">("en")
  const [selectedProject, setSelectedProject] = useState<number | null>(null)
  const sectionsRef = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark)
  }, [isDark])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up")
            setActiveSection(entry.target.id)
          }
        })
      },
      { threshold: 0.3, rootMargin: "0px 0px -20% 0px" },
    )

    sectionsRef.current.forEach((section) => {
      if (section) observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  const toggleTheme = () => {
    setIsDark(!isDark)
  }

  const toggleLanguage = () => {
    setLanguage(language === "pt" ? "en" : "pt")
  }

  const t = {
      en: {
    portfolio: "PORTFOLIO / 2025",
    name: "Marcus Fernandes",
    nameHighlight: "",
    intro: "Senior BI Analyst turning complex data into",
    introHighlight1: " clear insights",
    introText2: ", focused on",
    introHighlight2: " automation",
    introText3: ",",
    introHighlight3: " data modeling",
    introText4: " and",
    introHighlight4: " interactive dashboards.",
    available: "Available for projects",
    location: "Dublin, Ireland",
    currently: "CURRENTLY",
    role: "IT Business Analyst",
    company: "@ Kepak Group",
    period: "Dec 2024 — Present",
    specialties: "SPECIALTIES",
    experience: "Professional Experience",
    experiencePeriod: "2016 — 2025",
    overview: "Overview",
    challenges: "Challenges",
    results: "Results",
    viewProject: "View Project",
    technologies: "Technologies",
    jobs: [
      {
        year: "2024",
        role: "IT Business Analyst",
        company: "Kepak Group",
        description:
          "Designed and implemented Power BI and SQL Server solutions that automated HR and IT processes, reducing manual work by 95% and saving over 1,000 hours annually.",
        tech: ["Power BI", "SQL Server", "ETL", "Data Modeling"],
      },
      {
        year: "2023",
        role: "Data Analyst (Freelancer)",
        company: "Independent Projects",
        description:
          "Developed Power BI dashboards for logistics and e-commerce clients, automating reports and reducing manual Excel tasks by 80%.",
        tech: ["Power BI", "Power Query", "Excel", "DAX"],
      },
      {
        year: "2022",
        role: "Data Analyst",
        company: "HoxWi LTD",
        description:
          "Automated reporting pipelines integrating MongoDB APIs into Power BI, improving daily performance visibility and saving 10+ hours weekly.",
        tech: ["Power BI", "MongoDB", "API Integration"],
      },
      {
        year: "2021",
        role: "Data Analyst",
        company: "Accenture Brazil",
        description:
          "Built SQL procedures and SAP HANA models supporting reports for 18M+ ENEL customers, delivering 40% more results than planned.",
        tech: ["SQL", "SAP HANA", "Scrum", "Kanban"],
      },
      {
        year: "2016",
        role: "System Analyst",
        company: "Datamétrica & DXC Technology",
        description:
          "Supported large-scale IT operations and optimized Excel-based processes for major clients such as Banco do Brasil and Claro Telecom.",
        tech: ["Excel", "VBA", "SQL"],
      },
    ],
    projects: "Featured Projects",
    projectsList: [
      {
        title: "HR Attendance Automation",
        excerpt:
          "Automated attendance tracking with Power BI and SQL, reducing manual work by 95% and improving HR visibility.",
        date: "Feb 2025",
        tech: "Power BI + SQL",
        fullDescription: "Created a comprehensive HR attendance tracking system that automated manual processes, reducing workload by 95% and providing real-time visibility into attendance patterns.",
        challenges: "The main challenge was integrating data from multiple legacy systems and ensuring data accuracy across different departments.",
        results: "Reduced manual work by 95%, improved data accuracy by 80%, and enabled HR to make data-driven decisions faster.",
        technologies: ["Power BI", "SQL", "DAX", "Power Query"]
      },
      {
        title: "Maintenance Cost Analysis",
        excerpt:
          "Power BI dashboard analyzing 10 years of repair data, revealing cost inefficiencies and supporting €20K savings plan.",
        date: "Jan 2025",
        tech: "Power BI + ETL",
        fullDescription: "Developed a comprehensive dashboard analyzing 10 years of maintenance and repair data to identify cost inefficiencies and support strategic decision-making.",
        challenges: "Working with fragmented historical data and creating a unified data model that could handle inconsistent record formats.",
        results: "Identified potential savings of €20K annually and improved maintenance planning efficiency by 40%.",
        technologies: ["Power BI", "ETL", "DAX", "SQL"]
      },
      {
        title: "E-commerce Insights Dashboard",
        excerpt:
          "Delivered an interactive dashboard replacing manual Excel reporting and enabling real-time decision-making.",
        date: "Dec 2024",
        tech: "Power BI + DAX",
        fullDescription: "Created an interactive e-commerce analytics dashboard that replaced manual Excel reporting processes and enabled real-time decision-making for the sales team.",
        challenges: "Integrating data from multiple e-commerce platforms and creating a unified view of customer behavior and sales performance.",
        results: "Reduced reporting time from days to minutes and increased sales team productivity by 35%.",
        technologies: ["Power BI", "DAX", "Power Query", "Excel"]
      },
      {
        title: "Invoice Review Automation",
        excerpt:
          "Replaced manual invoice checks with a Power BI pipeline, cutting reporting time by 80%.",
        date: "Nov 2024",
        tech: "Power BI + Power Query",
        fullDescription: "Automated the invoice review process by implementing a Power BI pipeline that validates, processes, and reports on invoice data automatically.",
        challenges: "Handling various invoice formats and implementing validation rules that could catch errors without creating false positives.",
        results: "Cut reporting time by 80% and improved error detection by 65%, saving approximately 20 hours per week.",
        technologies: ["Power BI", "Power Query", "Excel", "DAX"]
      },
    ],
    viewProject: "View Project",
    connect: "Let’s Connect",
    connectText:
      "Open to new opportunities, collaborations, and conversations about BI, automation, and data analytics.",
    social: "SOCIAL LINKS",
    socialLinks: [
      { name: "LinkedIn", handle: "marcus-felipe", url: "https://www.linkedin.com/in/marcus-felipe" },
    ],
    footer: "© 2025 Marcus Felipe Fernandes. All rights reserved.",
    footerDev: "",
  },
      pt: {
    portfolio: "PORTFÓLIO / 2025",
    name: "Marcus Felipe",
    nameHighlight: "Fernandes",
    intro: "Analista de BI Sênior transformando dados complexos em",
    introHighlight1: " insights claros",
    introText2: ", com foco em",
    introHighlight2: " automação",
    introText3: ",",
    introHighlight3: " modelagem de dados",
    introText4: " e",
    introHighlight4: " dashboards interativos.",
    available: "Disponível para projetos",
    location: "Dublin, Irlanda",
    currently: "ATUALMENTE",
    role: "IT Business Analyst",
    company: "@ Kepak Group",
    period: "dez 2024 — presente",
    specialties: "ESPECIALIDADES",
    experience: "Experiência Profissional",
    experiencePeriod: "2016 — 2025",
    overview: "Visão Geral",
    challenges: "Desafios",
    results: "Resultados",
    viewProject: "Ver Projeto",
    technologies: "Tecnologias",
    jobs: [
      {
        year: "2024",
        role: "IT Business Analyst",
        company: "Kepak Group",
        description:
          "Desenvolveu soluções em Power BI e SQL Server que automatizaram processos de RH e TI, reduzindo o trabalho manual em 95% e economizando mais de 1.000 horas anuais.",
        tech: ["Power BI", "SQL Server", "ETL", "Modelagem de Dados"],
      },
      {
        year: "2023",
        role: "Analista de Dados (Freelancer)",
        company: "Projetos Independentes",
        description:
          "Criou dashboards personalizados em Power BI para clientes de logística e e-commerce, automatizando relatórios e reduzindo tarefas manuais em Excel em 80%.",
        tech: ["Power BI", "Power Query", "Excel", "DAX"],
      },
      {
        year: "2022",
        role: "Analista de Dados",
        company: "HoxWi LTD",
        description:
          "Automatizou pipelines de relatórios integrando APIs MongoDB ao Power BI, melhorando a visibilidade de desempenho diário e economizando mais de 10 horas semanais.",
        tech: ["Power BI", "MongoDB", "Integração de API"],
      },
      {
        year: "2021",
        role: "Analista de Dados",
        company: "Accenture Brasil",
        description:
          "Desenvolveu procedimentos SQL e modelos SAP HANA para relatórios de benefícios de mais de 18 milhões de clientes da ENEL, entregando 40% mais resultados do que o planejado.",
        tech: ["SQL", "SAP HANA", "Scrum", "Kanban"],
      },
      {
        year: "2016",
        role: "Analista de Sistemas",
        company: "Datamétrica & DXC Technology",
        description:
          "Deu suporte a operações de TI em larga escala e otimizou processos baseados em Excel para clientes como Banco do Brasil e Claro Telecom.",
        tech: ["Excel", "VBA", "SQL"],
      },
    ],
    projects: "Projetos em Destaque",
    projectsList: [
      {
        title: "Automação de Presenças (RH)",
        excerpt:
          "Automatização do controle de presenças com Power BI e SQL, reduzindo o trabalho manual em 95% e melhorando a visibilidade do RH.",
        date: "fev 2025",
        tech: "Power BI + SQL",
        fullDescription: "Criei um sistema abrangente de controle de presenças para RH que automatizou processos manuais, reduzindo a carga de trabalho em 95% e fornecendo visibilidade em tempo real dos padrões de presença.",
        challenges: "O principal desafio foi integrar dados de vários sistemas legados e garantir a precisão dos dados em diferentes departamentos.",
        results: "Redução do trabalho manual em 95%, melhoria da precisão dos dados em 80% e capacitação do RH para tomar decisões baseadas em dados mais rapidamente.",
        technologies: ["Power BI", "SQL", "DAX", "Power Query"]
      },
      {
        title: "Análise de Custos de Manutenção",
        excerpt:
          "Dashboard em Power BI analisando 10 anos de dados de reparos, identificando ineficiências e apoiando um plano de economia de €20 mil.",
        date: "jan 2025",
        tech: "Power BI + ETL",
        fullDescription: "Desenvolvi um dashboard abrangente analisando 10 anos de dados de manutenção e reparo para identificar ineficiências de custo e apoiar a tomada de decisões estratégicas.",
        challenges: "Trabalhar com dados históricos fragmentados e criar um modelo de dados unificado que pudesse lidar com formatos de registros inconsistentes.",
        results: "Identificação de potenciais economias de €20K anuais e melhoria da eficiência do planejamento de manutenção em 40%.",
        technologies: ["Power BI", "ETL", "DAX", "SQL"]
      },
      {
        title: "Dashboard de E-commerce",
        excerpt:
          "Dashboard interativo substituindo relatórios manuais em Excel e permitindo decisões em tempo real.",
        date: "dez 2024",
        tech: "Power BI + DAX",
        fullDescription: "Criei um dashboard interativo de análise de e-commerce que substituiu processos manuais de relatórios em Excel e permitiu a tomada de decisões em tempo real para a equipe de vendas.",
        challenges: "Integrar dados de várias plataformas de e-commerce e criar uma visão unificada do comportamento do cliente e desempenho de vendas.",
        results: "Redução do tempo de relatórios de dias para minutos e aumento da produtividade da equipe de vendas em 35%.",
        technologies: ["Power BI", "DAX", "Power Query", "Excel"]
      },
      {
        title: "Automação de Faturamento",
        excerpt:
          "Substituiu revisões manuais de faturas por um pipeline em Power BI, reduzindo o tempo de geração de relatórios em 80%.",
        date: "nov 2024",
        tech: "Power BI + Power Query",
        fullDescription: "Automatizei o processo de revisão de faturas implementando um pipeline em Power BI que valida, processa e reporta dados de faturas automaticamente.",
        challenges: "Lidar com vários formatos de faturas e implementar regras de validação que pudessem detectar erros sem criar falsos positivos.",
        results: "Redução do tempo de relatórios em 80% e melhoria na detecção de erros em 65%, economizando aproximadamente 20 horas por semana.",
        technologies: ["Power BI", "Power Query", "Excel", "DAX"]
      },
    ],
    viewProject: "Ver Projeto",
    connect: "Vamos Conversar",
    connectText:
      "Aberto a novas oportunidades, colaborações e conversas sobre BI, automação e análise de dados.",
    social: "REDES SOCIAIS",
    socialLinks: [
      { name: "LinkedIn", handle: "Marcus Fernandes", url: "https://www.linkedin.com/in/marcus-felipe" },
    ],
    footer: "© 2025 Marcus Felipe Fernandes. Todos os direitos reservados.",
    footerDev: "",
  },
  }

  const content = t[language]

  const sections = [
    { id: "intro", name: language === "pt" ? "Início" : "Intro" },
    { id: "work", name: language === "pt" ? "Experiência" : "Experience" },
    { id: "projects", name: language === "pt" ? "Projetos" : "Projects" },
    { id: "connect", name: language === "pt" ? "Contato" : "Connect" },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground relative">
      {selectedProject !== null && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-300 cursor-pointer"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-background border border-border rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-in zoom-in-95 duration-300 cursor-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-background/95 backdrop-blur-sm border-b border-border p-6 flex items-center justify-between z-10">
              <h2 className="text-2xl font-light">{content.projectsList[selectedProject].title}</h2>
              <button
                onClick={() => setSelectedProject(null)}
                className="p-2 rounded-lg hover:bg-muted transition-colors duration-300 cursor-pointer"
                aria-label="Fechar"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="p-6 space-y-8">
              <div className="w-full aspect-video bg-muted rounded-lg overflow-hidden border border-border">
                <img
                  src="/placeholder.svg"
                  alt={content.projectsList[selectedProject].title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  <span>{content.projectsList[selectedProject].date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                    />
                  </svg>
                  <span>{content.projectsList[selectedProject].tech}</span>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-lg font-medium flex items-center gap-2">
                  <div className="w-1 h-6 bg-primary rounded-full" />
                  {content.overview}
                </h3>
                <p className="text-muted-foreground leading-relaxed pl-4">
                  {content.projectsList[selectedProject].fullDescription}
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-lg font-medium flex items-center gap-2">
                  <div className="w-1 h-6 bg-primary rounded-full" />
                  {content.challenges}
                </h3>
                <p className="text-muted-foreground leading-relaxed pl-4">
                  {content.projectsList[selectedProject].challenges}
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-lg font-medium flex items-center gap-2">
                  <div className="w-1 h-6 bg-primary rounded-full" />
                  {content.results}
                </h3>
                <p className="text-muted-foreground leading-relaxed pl-4">
                  {content.projectsList[selectedProject].results}
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-lg font-medium flex items-center gap-2">
                  <div className="w-1 h-6 bg-primary rounded-full" />
                  {content.technologies}
                </h3>
                <div className="flex flex-wrap gap-2 pl-4">
                  {content.projectsList[selectedProject].technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-sm border border-border rounded-full hover:border-primary/50 transition-colors duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="fixed top-6 right-6 z-20">
        <button
          onClick={toggleLanguage}
          className="group flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-background/80 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 shadow-sm cursor-pointer"
          aria-label="Toggle language"
        >
          <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors duration-300">
            {language === "pt" ? "EN" : "PT"}
          </span>
          <svg
            className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors duration-300"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"
            />
          </svg>
        </button>
      </div>

      <nav className="fixed left-8 top-1/2 -translate-y-1/2 z-10 hidden lg:block">
        <div className="flex flex-col gap-4">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => document.getElementById(section.id)?.scrollIntoView({ behavior: "smooth" })}
              className="group flex items-center gap-3 cursor-pointer"
              aria-label={`Navigate to ${section.name}`}
            >
              <div
                className={`w-2 h-8 rounded-full transition-all duration-500 ${
                  activeSection === section.id
                    ? "bg-foreground"
                    : "bg-muted-foreground/30 group-hover:bg-muted-foreground/60"
                }`}
              />
              <span
                className={`text-xs font-medium whitespace-nowrap transition-all duration-300 ${
                  activeSection === section.id
                    ? "text-foreground opacity-100"
                    : "text-muted-foreground/50 opacity-100 group-hover:text-muted-foreground"
                }`}
              >
                {section.name}
              </span>
            </button>
          ))}
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-16">
        <header
          id="intro"
          ref={(el) => (sectionsRef.current[0] = el)}
          className="min-h-screen flex items-center opacity-0 relative"
        >
          <div className="grid lg:grid-cols-5 gap-12 sm:gap-16 w-full">
            <div className="lg:col-span-3 space-y-6 sm:space-y-8">
              <div className="space-y-3 sm:space-y-2">
                <div className="text-sm text-muted-foreground font-mono tracking-wider">{content.portfolio}</div>
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-light tracking-tight">
                  {content.name}
                  <br />
                  <span className="text-muted-foreground">{content.nameHighlight}</span>
                </h1>
              </div>

              <div className="space-y-6 max-w-md">
                <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
                  {content.intro}
                  <span className="text-foreground">{content.introHighlight1}</span>
                  {content.introText2}
                  <span className="text-foreground">{content.introHighlight2}</span>
                  {content.introText3}
                  <span className="text-foreground">{content.introHighlight3}</span>
                  {content.introText4}
                  <span className="text-foreground">{content.introHighlight4}</span>.
                </p>

                <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
                    {content.available}
                  </div>
                  <div>{content.location}</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 flex flex-col justify-end space-y-6 sm:space-y-8 mt-8 lg:mt-0">
              <div className="flex justify-center lg:justify-start">
                <div className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-full overflow-hidden border-2 border-border hover:border-primary/50 transition-all duration-500 shadow-lg">
                  <img src="/professional-headshot.jpeg" alt="Profile photo" className="w-full h-full object-cover" />
                </div>
              </div>

              <div className="space-y-4">
                <div className="text-sm text-muted-foreground font-mono">{content.currently}</div>
                <div className="space-y-2">
                  <div className="text-foreground">{content.role}</div>
                  <div className="text-muted-foreground">{content.company}</div>
                  <div className="text-xs text-muted-foreground">{content.period}</div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="text-sm text-muted-foreground font-mono">{content.specialties}</div>
                <div className="flex flex-wrap gap-2">
                  {["Python", "SQL", "Power BI", "Excel", "Tableau", "R"].map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 text-xs border border-border rounded-full hover:border-primary/50 transition-colors duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce">
            <button
              onClick={() => document.getElementById("work")?.scrollIntoView({ behavior: "smooth" })}
              className="flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors duration-300 cursor-pointer"
              aria-label="Scroll to next section"
            >
              <span className="text-xs font-mono">{language === "pt" ? "Role para baixo" : "Scroll down"}</span>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </button>
          </div>
        </header>

        <section
          id="work"
          ref={(el) => (sectionsRef.current[1] = el)}
          className="min-h-screen py-20 sm:py-32 opacity-0"
        >
          <div className="space-y-12 sm:space-y-16">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <h2 className="text-3xl sm:text-4xl font-light">{content.experience}</h2>
              <div className="text-sm text-muted-foreground font-mono">{content.experiencePeriod}</div>
            </div>

            <div className="relative">
              <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-primary/30 to-primary/10 hidden lg:block" />

              <div className="absolute left-0 -top-6 hidden lg:flex items-center gap-2 text-xs text-muted-foreground">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
                <span>{language === "pt" ? "Mais recente" : "Most recent"}</span>
              </div>

              <div className="space-y-8 sm:space-y-12">
                {content.jobs.map((job, index) => (
                  <div
                    key={index}
                    className="group grid lg:grid-cols-12 gap-4 sm:gap-8 py-6 sm:py-8 border-b border-border/50 hover:border-border transition-colors duration-500 relative"
                  >
                    <div className="absolute left-0 top-8 w-2 h-2 bg-primary rounded-full hidden lg:block -translate-x-[3.5px] group-hover:scale-150 transition-transform duration-300" />

                    <div className="lg:col-span-2 lg:pl-8">
                      <div className="text-xl sm:text-2xl font-light text-muted-foreground group-hover:text-foreground transition-colors duration-500">
                        {job.year}
                      </div>
                    </div>

                    <div className="lg:col-span-6 space-y-3">
                      <div>
                        <h3 className="text-lg sm:text-xl font-medium">{job.role}</h3>
                        <div className="text-muted-foreground">{job.company}</div>
                      </div>
                      <p className="text-muted-foreground leading-relaxed max-w-lg">{job.description}</p>
                    </div>

                    <div className="lg:col-span-4 flex flex-wrap gap-2 lg:justify-end mt-2 lg:mt-0">
                      {job.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 text-xs text-muted-foreground rounded group-hover:text-primary transition-colors duration-500"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="projects"
          ref={(el) => (sectionsRef.current[2] = el)}
          className="min-h-screen py-20 sm:py-32 opacity-0"
        >
          <div className="space-y-12 sm:space-y-16">
            <h2 className="text-3xl sm:text-4xl font-light">{content.projects}</h2>

            <div className="grid gap-6 sm:gap-8 lg:grid-cols-2">
              {content.projectsList.map((post, index) => (
                <article
                  key={index}
                  onClick={() => setSelectedProject(index)}
                  className="group p-6 sm:p-8 border border-border rounded-lg hover:border-primary/50 transition-all duration-500 hover:shadow-lg cursor-pointer"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs text-muted-foreground font-mono">
                      <span>{post.date}</span>
                      <span>{post.tech}</span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-medium group-hover:text-primary transition-colors duration-300">
                      {post.title}
                    </h3>

                    <p className="text-muted-foreground leading-relaxed">{post.excerpt}</p>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                      <span>{content.viewProject}</span>
                      <svg
                        className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17 8l4 4m0 0l-4 4m4-4H3"
                        />
                      </svg>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="connect" ref={(el) => (sectionsRef.current[3] = el)} className="py-20 sm:py-32 opacity-0">
          <div className="grid lg:grid-cols-2 gap-12 sm:gap-16">
            <div className="space-y-6 sm:space-y-8">
              <h2 className="text-3xl sm:text-4xl font-light">{content.connect}</h2>

              <div className="space-y-6">
                <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">{content.connectText}</p>

                <div className="space-y-4">
                  <Link
                    href="mailto:marcusffernandes@hotmail.com"
                    className="group flex items-center gap-3 text-foreground hover:text-primary transition-colors duration-300 cursor-pointer"
                  >
                    <span className="text-base sm:text-lg">marcusffernandes@hotmail.com</span>
                    <svg
                      className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>

            <div className="space-y-6 sm:space-y-8">
              <div className="text-sm text-muted-foreground font-mono">{content.social}</div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {content.socialLinks.map((social) => (
                  <Link
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group p-4 border rounded-lg transition-all duration-300 hover:shadow-sm cursor-pointer ${
                      social.isContactForm
                        ? "bg-foreground/90 border-foreground hover:bg-foreground hover:border-foreground col-span-1 sm:col-span-2"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {social.isContactForm && (
                        <svg className="w-5 h-5 text-background" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                          />
                        </svg>
                      )}
                      <div className="space-y-1 flex-1">
                        <div
                          className={`transition-colors duration-300 ${
                            social.isContactForm
                              ? "text-background font-medium"
                              : "text-foreground group-hover:text-primary"
                          }`}
                        >
                          {social.name}
                        </div>
                        <div
                          className={`text-sm ${social.isContactForm ? "text-background/80" : "text-muted-foreground"}`}
                        >
                          {social.handle}
                        </div>
                      </div>
                      {social.isContactForm && (
                        <svg
                          className="w-5 h-5 text-background group-hover:translate-x-1 transition-transform duration-300"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17 8l4 4m0 0l-4 4m4-4H3"
                          />
                        </svg>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <footer className="py-12 sm:py-16 border-t border-border">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 sm:gap-8">
            <div className="space-y-2">
              <div className="text-sm text-muted-foreground">{content.footer}</div>
              <div className="text-xs text-muted-foreground">{content.footerDev}</div>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={toggleTheme}
                className="group p-3 rounded-lg border border-border hover:border-primary/50 transition-all duration-300 cursor-pointer"
                aria-label="Toggle theme"
              >
                {isDark ? (
                  <svg
                    className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors duration-300"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.706-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707a1 1 0 001.414 0zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"
                      clipRule="evenodd"
                    />
                  </svg>
                ) : (
                  <svg
                    className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors duration-300"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                  </svg>
                )}
              </button>

              <button className="group p-3 rounded-lg border border-border hover:border-primary/50 transition-all duration-300 cursor-pointer">
                <svg
                  className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
              </button>
            </div>
          </div>
        </footer>
      </main>

      <div className="fixed bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background via-background/80 to-transparent pointer-events-none"></div>
    </div>
  )
}
