import CurrentYear from "./components/CurrentYear";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 font-sans">
      {/* NAV */}
      <nav className="fixed top-0 inset-x-0 z-50 flex items-center justify-between px-6 py-4 bg-white/80 backdrop-blur border-b border-slate-100">
        <span className="font-semibold text-lg tracking-tight">
          IA<span className="text-violet-600">para</span>Devs
        </span>
        <a
          href="#inscripcion"
          className="rounded-full bg-violet-600 px-5 py-2 text-sm font-medium text-white hover:bg-violet-700 transition-colors"
        >
          Inscríbete
        </a>
      </nav>

      {/* HERO */}
      <section className="flex flex-col items-center justify-center text-center px-6 pt-40 pb-28 bg-gradient-to-b from-violet-50 to-white">
        <span className="animate-fade-up inline-block rounded-full bg-violet-100 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-violet-700 mb-6">
          Nueva edición · Enero 2025
        </span>
        <h1 className="animate-fade-up delay-100 max-w-3xl text-5xl font-bold leading-tight tracking-tight text-slate-900 sm:text-6xl">
          Domina la{" "}
          <span className="text-violet-600">Inteligencia Artificial</span>{" "}
          como desarrollador
        </h1>
        <p className="animate-fade-up delay-200 mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
          Un programa intensivo y práctico para integrar LLMs, agentes y
          pipelines de IA en tus proyectos reales. Sin teoría innecesaria.
        </p>
        <div className="animate-fade-up delay-300 mt-10 flex flex-col sm:flex-row gap-4">
          <a
            href="#inscripcion"
            className="rounded-full bg-violet-600 px-8 py-3 text-base font-semibold text-white shadow-md hover:bg-violet-700 transition-colors"
          >
            Reservar plaza →
          </a>
          <a
            href="#programa"
            className="rounded-full border border-slate-300 px-8 py-3 text-base font-medium text-slate-700 hover:bg-slate-50 transition-colors"
          >
            Ver programa
          </a>
        </div>
        <p className="animate-fade-up delay-400 mt-6 text-sm text-slate-400">
          Plazas limitadas · Garantía de devolución en 7 días
        </p>
      </section>

      {/* STATS */}
      <section className="py-14 border-y border-slate-100 bg-white">
        <div className="mx-auto max-w-4xl grid grid-cols-2 sm:grid-cols-4 gap-8 px-6 text-center">
          {[
            { value: "8 semanas", label: "de formación" },
            { value: "+40 h", label: "de contenido práctico" },
            { value: "12", label: "proyectos reales" },
            { value: "24/7", label: "comunidad privada" },
          ].map(({ value, label }) => (
            <div key={label}>
              <p className="text-3xl font-bold text-violet-600">{value}</p>
              <p className="mt-1 text-sm text-slate-500">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PROGRAMA */}
      <section id="programa" className="py-24 px-6 bg-slate-50">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold text-center mb-12 text-slate-900">
            Qué aprenderás
          </h2>
          <ol className="relative border-l border-violet-200 space-y-10 pl-8">
            {[
              {
                week: "Semana 1–2",
                title: "Fundamentos de LLMs y la API de Claude / OpenAI",
                desc: "Tokens, contexto, prompting avanzado y function calling.",
              },
              {
                week: "Semana 3–4",
                title: "RAG y bases de datos vectoriales",
                desc: "Embeddings, Pinecone / pgvector, pipelines de recuperación.",
              },
              {
                week: "Semana 5–6",
                title: "Agentes autónomos y herramientas",
                desc: "LangChain / LlamaIndex, MCP, orquestación multi-agente.",
              },
              {
                week: "Semana 7–8",
                title: "Puesta en producción",
                desc: "Observabilidad, coste, latencia, CI/CD con IA.",
              },
            ].map(({ week, title, desc }) => (
              <li key={week} className="relative">
                <span className="absolute -left-[2.1rem] flex h-6 w-6 items-center justify-center rounded-full bg-violet-600 ring-4 ring-white">
                  <span className="h-2 w-2 rounded-full bg-white" />
                </span>
                <p className="text-xs font-semibold uppercase tracking-widest text-violet-500 mb-1">
                  {week}
                </p>
                <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
                <p className="mt-1 text-slate-500">{desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* PARA QUIÉN */}
      <section className="py-24 px-6 bg-white">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-12 text-slate-900">
            ¿Para quién es?
          </h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              {
                icon: "⚡",
                title: "Desarrolladores web",
                desc: "Que quieren añadir capacidades de IA a sus aplicaciones sin abandonar su stack.",
              },
              {
                icon: "🔧",
                title: "Engineers en empresas",
                desc: "Que necesitan entender qué es viable con IA para tomar mejores decisiones técnicas.",
              },
              {
                icon: "🚀",
                title: "Freelancers y founders",
                desc: "Que quieren ofrecer productos con IA y diferenciarse en el mercado.",
              },
            ].map(({ icon, title, desc }) => (
              <div
                key={title}
                className="rounded-2xl border border-slate-100 p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <span className="text-3xl">{icon}</span>
                <h3 className="mt-4 font-semibold text-slate-900">{title}</h3>
                <p className="mt-2 text-sm text-slate-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIOS */}
      <section className="py-24 px-6 bg-violet-600 text-white">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-12">
            Lo que dicen los alumnos
          </h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {[
              {
                quote:
                  "Pasé de no saber nada de IA a tener mi primer agente en producción en 6 semanas. El programa es muy práctico.",
                name: "Ana García",
                role: "Full-stack developer",
              },
              {
                quote:
                  "La parte de RAG y vectores fue reveladora. Ahora le doy a mis clientes un diferenciador real.",
                name: "Carlos Ruiz",
                role: "Freelance engineer",
              },
            ].map(({ quote, name, role }) => (
              <blockquote
                key={name}
                className="rounded-2xl bg-white/10 p-6 backdrop-blur"
              >
                <p className="text-sm leading-relaxed opacity-90">"{quote}"</p>
                <footer className="mt-4">
                  <p className="font-semibold">{name}</p>
                  <p className="text-xs opacity-70">{role}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* INSCRIPCIÓN */}
      <section id="inscripcion" className="py-24 px-6 bg-white">
        <div className="mx-auto max-w-md text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-3">
            Reserva tu plaza
          </h2>
          <p className="text-slate-500 mb-8">
            Próxima edición: <strong>enero 2025</strong>. Plazas limitadas a 30
            alumnos.
          </p>
          <div className="rounded-2xl border border-slate-100 shadow-lg p-8">
            <p className="text-5xl font-bold text-slate-900">
              497 €
              <span className="text-lg font-normal text-slate-400 ml-1">
                / acceso completo
              </span>
            </p>
            <ul className="mt-6 space-y-2 text-sm text-slate-600 text-left">
              {[
                "8 semanas de contenido en vídeo + código",
                "Sesiones en directo semanales",
                "Acceso de por vida al material",
                "Comunidad privada de alumnos",
                "Proyectos con feedback real",
                "Garantía de devolución 7 días",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="text-violet-500">✓</span> {item}
                </li>
              ))}
            </ul>
            <a
              href="mailto:juandavel@gmail.com?subject=Reserva%20IA%20para%20Devs"
              className="mt-8 block w-full rounded-full bg-violet-600 py-3 text-center text-sm font-semibold text-white hover:bg-violet-700 transition-colors"
            >
              Inscribirme ahora →
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 px-6 border-t border-slate-100 text-center text-sm text-slate-400">
        <p>
          © <CurrentYear /> IApara Devs ·{" "}
          <a href="https://martinezdavel.cloud" className="hover:text-slate-600 transition-colors">
            martinezdavel.cloud
          </a>
        </p>
      </footer>
    </div>
  );
}
