import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Search, 
  ChevronRight, 
  Library, 
  Info, 
  ExternalLink,
  Filter,
  ArrowUpRight
} from 'lucide-react';

interface Notebook {
  id: string;
  title: string;
  url: string;
  category: string;
  description: string;
}

const NOTEBOOKS: Notebook[] = [
  {
    id: '1',
    title: 'Monitoreo Ambiental – Experto',
    url: 'https://notebooklm.google.com/notebook/56ef00d5-6db1-4ec7-9292-c43d77914e26/preview',
    category: 'Monitoreo',
    description: 'Recurso técnico para especialistas en monitoreo de calidad ambiental.'
  },
  {
    id: '2',
    title: 'Reglamento de Supervisión del OEFA',
    url: 'https://notebooklm.google.com/notebook/c50fada7-b4e8-4a2f-a75a-fd79df034143',
    category: 'Supervisión',
    description: 'Lineamientos para las acciones de supervisión y fiscalización ambiental del OEFA.'
  },
  {
    id: '3',
    title: 'Monitoreo de Ruido Ambiental (NTP ISO 1996 1 y 2)',
    url: 'https://notebooklm.google.com/notebook/27a579dd-af7b-413c-95f5-d0d623bcacab',
    category: 'Monitoreo',
    description: 'Estándares internacionales para la medición y evaluación de ruido ambiental.'
  },
  {
    id: '4',
    title: 'Sanciones a ADRS',
    url: 'https://notebooklm.google.com/notebook/439a2756-b0e7-47b3-b378-6c01a23c8c80',
    category: 'Fiscalización',
    description: 'Manual de sanciones aplicables a las Áreas de Degradación de Residuos.'
  },
  {
    id: '5',
    title: 'RRSS: Ley y Reglamento',
    url: 'https://notebooklm.google.com/notebook/21144593-de50-4407-843d-ad34a01a7c09/preview',
    category: 'Residuos',
    description: 'Marco legal completo de la Gestión Integral de Residuos Sólidos (DL 1278).'
  },
  {
    id: '6',
    title: 'RH - Residuos Sólidos Hospitalarios',
    url: 'https://notebooklm.google.com/notebook/636da2a7-b298-4473-8f6d-64845d808677',
    category: 'Residuos',
    description: 'Gestión técnica y normativa de residuos en establecimientos de salud.'
  },
  {
    id: '7',
    title: 'RCD - Residuos de la Construcción y demolición',
    url: 'https://notebooklm.google.com/notebook/2ea74650-4ab3-467a-a09c-28a3c5914328',
    category: 'Residuos',
    description: 'Reglamento para la gestión de residuos de construcción y demolición.'
  },
  {
    id: '8',
    title: 'RAEE - Residuos de Aparatos Eléctricos y Electrónicos',
    url: 'https://notebooklm.google.com/notebook/07485244-54f4-446c-aada-c77ee220720a/preview',
    category: 'Residuos',
    description: 'Normativa para el manejo de residuos de aparatos eléctricos y electrónicos.'
  },
  {
    id: '9',
    title: 'NFU - Neumáticos Fuera de Uso',
    url: 'https://notebooklm.google.com/notebook/11335a04-46d7-4b61-a46a-bb6f2044adf2/preview',
    category: 'Residuos',
    description: 'Régimen especial de gestión y manejo de neumáticos fuera de uso.'
  },
  {
    id: '10',
    title: 'Economía Circular',
    url: 'https://notebooklm.google.com/notebook/0c60a59d-b608-4c96-a319-e2ae18c4c142/preview',
    category: 'Sustentabilidad',
    description: 'Principios y hojas de ruta para la transición hacia la economía circular.'
  },
  {
    id: '11',
    title: 'HC: Huella de Carbono basado en la NTP',
    url: 'https://notebooklm.google.com/notebook/a0d95adf-58d9-40b1-a88e-02b832cf4177/preview',
    category: 'Sustentabilidad',
    description: 'Cálculo y gestión de la huella de carbono según Normas Técnicas Peruanas.'
  },
  {
    id: '12',
    title: 'HH: Huella Hídrica basado en la NTP',
    url: 'https://notebooklm.google.com/notebook/39c62b03-296e-4d1d-99e1-aa2e183c445b/preview',
    category: 'Sustentabilidad',
    description: 'Gestión y medición de la huella hídrica bajo estándares técnicos.'
  },
  {
    id: '13',
    title: 'ISO 14001:2026 SISTEMA DE GESTIÓN AMBIENTAL',
    url: 'https://notebooklm.google.com/notebook/884e4b21-a885-4a9a-96f3-bfa04914e9c5/preview',
    category: 'Gestión',
    description: 'Aspectos clave de la norma ISO para sistemas de gestión ambiental.'
  },
  {
    id: '14',
    title: 'Guía: Recuperación de ADRS',
    url: 'https://notebooklm.google.com/notebook/512118a6-ce91-4e36-b2cf-e76d0b0bdc90/preview',
    category: 'Gestión',
    description: 'Directrices para la recuperación de áreas degradadas por residuos sólidos.'
  },
  {
    id: '15',
    title: 'Instrumentos de Gestión Ambiental e Impactos Ambientales',
    url: 'https://notebooklm.google.com/notebook/fa9b597c-ce4d-41c6-a84d-75ebeaf8586a',
    category: 'Instrumentos',
    description: 'Análisis de IGAS y evaluación de impactos en el marco del SEIA.'
  },
  {
    id: '16',
    title: 'Reglamento: Agricultura (Agrario / Riego)',
    url: 'https://notebooklm.google.com/notebook/ed34bca3-d3b2-4fe5-94be-c04627239776',
    category: 'Reglamentos',
    description: 'Gestión y regulación ambiental para el sector agrario y de riego.'
  },
  {
    id: '17',
    title: 'Reglamento: Minería – Exploración',
    url: 'https://notebooklm.google.com/notebook/7b746c5f-c652-4095-ba11-03a2b94ebcde/preview',
    category: 'Reglamentos',
    description: 'Regulación ambiental específica para la etapa de exploración minera.'
  },
  {
    id: '18',
    title: 'Reglamento: Minería - Explotación, Beneficio, Labor General, Transporte y Almacenamiento',
    url: 'https://notebooklm.google.com/notebook/9cd5b1e1-8128-422e-8d02-ee315865515a/preview',
    category: 'Reglamentos',
    description: 'Normas ambientales para explotación y beneficio en minería.'
  },
  {
    id: '19',
    title: 'Reglamento: Industria Manufacturera y Comercio Interno',
    url: 'https://notebooklm.google.com/notebook/03537f12-b0e8-4273-9943-20461418538a',
    category: 'Reglamentos',
    description: 'Regulación ambiental para la industria y comercio nacional.'
  },
  {
    id: '20',
    title: 'Reglamento: Hidrocarburos',
    url: 'https://notebooklm.google.com/notebook/fe253653-e407-481e-95b0-63e8ad093e09/preview',
    category: 'Reglamentos',
    description: 'Marco normativo ambiental para actividades de hidrocarburos.'
  },
  {
    id: '21',
    title: 'Reglamento: Pesca y Acuicultura',
    url: 'https://notebooklm.google.com/notebook/00163e68-0413-4bfe-b893-f5a0e0b0c419',
    category: 'Reglamentos',
    description: 'Estatutos ambientales para la pesca y la acuicultura.'
  },
  {
    id: '22',
    title: 'Reglamento: Saneamiento, Construcción y Vivienda',
    url: 'https://notebooklm.google.com/notebook/6039c230-6550-4b95-8c1c-bfb713eb7883/preview',
    category: 'Reglamentos',
    description: 'Regulación ambiental para proyectos de vivienda y saneamiento.'
  },
  {
    id: '23',
    title: 'Reglamento: Transportes',
    url: 'https://notebooklm.google.com/notebook/1e73d68d-7e74-461a-8693-e55f1a587577/preview',
    category: 'Reglamentos',
    description: 'Gestión ambiental en infraestructura y servicios de transporte.'
  },
  {
    id: '24',
    title: 'Reglamento: Electricidad',
    url: 'https://notebooklm.google.com/notebook/c7a95ca0-9ee0-41b5-a7f8-adbc6cb721c6/preview',
    category: 'Reglamentos',
    description: 'Normativa ambiental para generación, transmisión y distribución eléctrica.'
  },
  {
    id: '25',
    title: 'Reglamento: Turismo',
    url: 'https://notebooklm.google.com/notebook/656ff425-47ef-490c-ba2e-d646437a8bdd/preview',
    category: 'Reglamentos',
    description: 'Lineamientos ambientales para el desarrollo de actividades turísticas.'
  },
  {
    id: '26',
    title: 'Reglamento: Justicia',
    url: 'https://notebooklm.google.com/notebook/ea813f0c-13e8-425d-ae8f-6e8d9902b20f/preview',
    category: 'Reglamentos',
    description: 'Consideraciones ambientales en el ámbito del sector justicia.'
  },
  {
    id: '27',
    title: 'Reglamento: Comunicaciones',
    url: 'https://notebooklm.google.com/notebook/633329e5-aaa6-488a-bf81-ccd4d74de685/preview',
    category: 'Reglamentos',
    description: 'Regulación ambiental para infraestructura de telecomunicaciones.'
  },
];

const CATEGORIES = ['Todos', ...Array.from(new Set(NOTEBOOKS.map(n => n.category)))];

export default function App() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [isInfoOpen, setIsInfoOpen] = useState(false);

  const filteredNotebooks = useMemo(() => {
    return NOTEBOOKS.filter(n => {
      const matchesSearch = n.title.toLowerCase().includes(search.toLowerCase()) || 
                          n.description.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = activeCategory === 'Todos' || n.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-equilibria-purple/20">
      {/* Modal - Info */}
      <AnimatePresence>
        {isInfoOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsInfoOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-white rounded-3xl p-8 max-w-lg w-full shadow-2xl overflow-hidden border border-slate-100"
            >
              <div className="absolute top-0 right-0 p-4">
                <button 
                  onClick={() => setIsInfoOpen(false)}
                  className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400 hover:text-slate-600"
                >
                  <Search className="w-5 h-5 rotate-45" /> {/* Using Search rotated as an X placeholder or X from lucide if imported */}
                </button>
              </div>

              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-equilibria-purple/10 rounded-2xl flex items-center justify-center text-equilibria-purple">
                  <Info className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">Sobre la herramienta</h3>
              </div>

              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  Esta aplicación web reune todo el poder de <span className="font-bold text-slate-900">Notebook LM</span>, una herramienta de inteligencia artificial de Google, basada en Gemini, diseñada para analizar, resumir y organizar documentos personales (PDFs, Google Docs, notas, audios, webs y videos de YouTube) para facilitar el estudio, investigación y creación de contenidos.
                </p>
                <div className="p-4 bg-amber-50 border border-amber-100 rounded-2xl text-sm text-amber-800">
                  <p className="font-bold flex items-center gap-2 mb-1">
                    <span>⚠️</span> Aviso de Responsabilidad
                  </p>
                  <p>
                    Al contener resultados basados en la IA, el uso de las respuestas debe verificarse siempre antes de su aplicación. El uso de la herramienta es de responsabilidad absoluta del usuario.
                  </p>
                </div>
              </div>

              <button 
                onClick={() => setIsInfoOpen(false)}
                className="w-full mt-8 py-4 bg-equilibria-purple text-white font-bold rounded-2xl shadow-lg shadow-equilibria-purple/20 hover:-translate-y-0.5 transition-all active:scale-95"
              >
                Entendido
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-equilibria-purple rounded-xl flex items-center justify-center text-white shadow-lg shadow-equilibria-purple/20">
              <Library className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">
                Consulta al Experto <span className="text-equilibria-purple underline decoration-equilibria-cyan/50 underline-offset-4">EQ</span>
              </h1>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mt-0.5">Equilibria Consulting</p>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center gap-6">
            <a 
              href="https://equilibria360.com/biblioteca-de-recursos/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-sm font-medium text-slate-600 hover:text-equilibria-purple transition-colors"
            >
              Pack de información
            </a>
            <button 
              onClick={() => setIsInfoOpen(true)}
              className="text-sm font-medium text-slate-600 hover:text-equilibria-purple transition-colors cursor-pointer"
            >
              Sobre la herramienta
            </button>
            <a 
              href="https://equilibria360.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-equilibria-purple text-white text-sm font-bold rounded-full hover:shadow-xl hover:shadow-equilibria-purple/20 transition-all active:scale-95 inline-block"
            >
              Portal Equilibria
            </a>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-4 py-1.5 bg-equilibria-cyan/10 text-equilibria-teal text-xs font-bold rounded-full mb-6 border border-equilibria-cyan/20">
              CENTRO DE CONOCIMIENTO TÉCNICO
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
              ¿Tienes dudas técnicas? <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-equilibria-purple to-equilibria-royal">Pregúntale a nuestro Experto EQ</span>
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              Selecciona un tema de nuestra biblioteca especializada y realiza tus consultas normativas a través de NotebookLM.
            </p>
          </motion.div>
        </div>

        {/* Search and Filters */}
        <div className="mb-12 space-y-8">
          <div className="relative max-w-2xl mx-auto">
            <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
              <Search className="w-5 h-5 text-slate-400" />
            </div>
            <input
              type="text"
              placeholder="Busca un reglamento, ley o tema específico..."
              className="w-full bg-white border-2 border-slate-100 h-16 pl-14 pr-6 rounded-2xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-equilibria-purple/30 focus:ring-4 focus:ring-equilibria-purple/5 transition-all text-lg shadow-sm"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <div className="flex items-center gap-2 mr-4 text-slate-500 font-semibold text-sm uppercase tracking-wider">
              <Filter className="w-4 h-4" />
              Categorías:
            </div>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
                  activeCategory === cat
                    ? 'bg-equilibria-purple text-white shadow-lg shadow-equilibria-purple/20 scale-105'
                    : 'bg-white border border-slate-200 text-slate-600 hover:border-equilibria-purple/30 hover:text-equilibria-purple shadow-sm'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid of Results */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredNotebooks.map((notebook, index) => (
              <motion.div
                key={notebook.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <div className="group relative bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-equilibria-purple/10 hover:-translate-y-2 transition-all duration-300 flex flex-col h-full overflow-hidden">
                  {/* Category Badge */}
                  <div className="mb-6 flex justify-between items-start">
                    <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest border ${
                      notebook.category === 'Residuos' ? 'bg-orange-50 text-orange-600 border-orange-100' :
                      notebook.category === 'Supervisión' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                      notebook.category === 'Monitoreo' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                      notebook.category === 'Fiscalización' ? 'bg-rose-50 text-rose-600 border-rose-100' :
                      notebook.category === 'Sustentabilidad' ? 'bg-equilibria-cyan/10 text-equilibria-teal border-equilibria-cyan/20' :
                      notebook.category === 'Gestión' ? 'bg-indigo-50 text-indigo-600 border-indigo-100' :
                      notebook.category === 'Instrumentos' ? 'bg-amber-50 text-amber-600 border-amber-100' :
                      notebook.category === 'Reglamentos' ? 'bg-indigo-50 text-indigo-600 border-indigo-100' :
                      'bg-slate-50 text-slate-600 border-slate-100'
                    }`}>
                      {notebook.category}
                    </span>
                    <div className="p-2 bg-slate-50 rounded-xl text-slate-400 group-hover:bg-equilibria-purple group-hover:text-white transition-colors duration-300 shadow-inner">
                      <BookOpen className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="flex-grow">
                    <h3 className="text-xl font-bold text-slate-900 mb-4 leading-snug group-hover:text-equilibria-purple transition-colors">
                      {notebook.title}
                    </h3>
                    <p className="text-sm text-slate-500 line-clamp-3 leading-relaxed mb-8">
                      {notebook.description}
                    </p>
                  </div>

                  <a 
                    href={notebook.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="mt-auto flex items-center justify-between w-full py-4 px-6 bg-slate-900 group-hover:bg-equilibria-purple text-white rounded-2xl font-bold transition-all duration-300 shadow-lg shadow-black/10 active:scale-[0.98]"
                  >
                    <span>Consultar ahora</span>
                    <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </a>

                  {/* Decorative background element */}
                  <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-equilibria-purple/5 rounded-full blur-2xl group-hover:bg-equilibria-purple/10 transition-colors" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {filteredNotebooks.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="text-center py-24 bg-white rounded-3xl border-2 border-dashed border-slate-200"
          >
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="w-10 h-10 text-slate-300" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">No encontramos resultados</h3>
            <p className="text-slate-500">Intenta buscar con otros términos o cambia la categoría.</p>
            <button 
              onClick={() => {setSearch(''); setActiveCategory('Todos');}}
              className="mt-6 text-equilibria-purple font-bold hover:underline"
            >
              Ver toda la biblioteca
            </button>
          </motion.div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-16 mt-20 border-t-8 border-equilibria-purple">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-equilibria-purple">
                <Library className="w-5 h-5" />
              </div>
              <span className="text-xl font-black text-white tracking-tight">Experto EQ</span>
            </div>
            <p className="text-sm leading-relaxed">
              Una iniciativa de Equilibria para democratizar el acceso al conocimiento técnico y normativo especializado en el sector ambiental.
            </p>
          </div>
          
          <div className="space-y-4">
            <h4 className="text-white font-bold mb-6 flex items-center gap-2">
              <Info className="w-4 h-4 text-equilibria-cyan" />
              Acerca de NotebookLM
            </h4>
            <p className="text-xs leading-relaxed">
              NotebookLM es una herramienta experimental de Google que utiliza IA para ayudarte a organizar y realizar consultas sobre documentos específicos de forma inteligente.
            </p>
            <a href="https://notebooklm.google.com/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-xs font-bold text-equilibria-cyan hover:underline">
              Saber más <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <div className="space-y-4 text-right md:text-left flex flex-col items-end md:items-start">
            <h4 className="text-white font-bold mb-6">Contáctanos</h4>
            <p className="text-sm italic">Equilibria Consulting</p>
            <p className="text-xs text-slate-500 mt-8">
              © 2026 Equilibria. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
