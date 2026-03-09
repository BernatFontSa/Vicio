import React from 'react';
import { Link } from 'react-router-dom';
import { FaGitAlt, FaCode, FaUsers, FaTrophy, FaArrowRight, FaPlay } from 'react-icons/fa';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white">
      {/* Header Navigation */}
      <header className="fixed w-full top-0 z-50 bg-black/80 backdrop-blur border-b border-red-900">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <FaGitAlt className="text-2xl text-red-600" />
            <span className="text-2xl font-bold">Git Academy</span>
          </div>
          <div className="hidden md:flex gap-6">
            <a href="#features" className="hover:text-red-500 transition">Características</a>
            <a href="#learning" className="hover:text-red-500 transition">Aprender</a>
            <a href="#community" className="hover:text-red-500 transition">Comunidad</a>
          </div>
          <Link to="/editor" className="bg-red-700 hover:bg-red-800 px-6 py-2 rounded-lg font-semibold transition">
            Ir al Editor
          </Link>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent">
            Domina Git
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 mb-8 max-w-3xl mx-auto">
            Aprende control de versiones de forma interactiva con editor de código integrado y casos de prueba reales
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/editor" className="bg-red-700 hover:bg-red-800 px-8 py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-2 transition transform hover:scale-105">
              <FaPlay /> Comenzar Ahora
            </Link>
            <a href="#features" className="border-2 border-red-600 hover:bg-red-900/20 px-8 py-4 rounded-lg font-bold text-lg transition">
              Explorar
            </a>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-900/50 border-y border-red-900">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-4xl font-bold text-red-600 mb-2">1000+</div>
            <div className="text-gray-400">Estudiantes Activos</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-red-600 mb-2">50+</div>
            <div className="text-gray-400">Lecciones Interactivas</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-red-600 mb-2">100%</div>
            <div className="text-gray-400">Práctico y Gratuito</div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16">¿Por qué Git Academy?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              icon: <FaCode className="text-3xl" />,
              title: "Editor Integrado",
              description: "Practica directamente en el navegador con Monaco Editor, sin necesidad de configuraciones"
            },
            {
              icon: <FaTrophy className="text-3xl" />,
              title: "Casos de Prueba",
              description: "Resuelve desafíos reales y obtén feedback inmediato sobre tus soluciones"
            },
            {
              icon: <FaUsers className="text-3xl" />,
              title: "Comunidad Activa",
              description: "Conecta con otros desarrolladores y comparte tus progresos"
            },
            {
              icon: <FaGitAlt className="text-3xl" />,
              title: "Aprendizaje Git",
              description: "Desde conceptos básicos hasta workflows avanzados con Git"
            },
            {
              icon: <FaArrowRight className="text-3xl" />,
              title: "Aprendizaje Progresivo",
              description: "Lecciones estructuradas que van de lo básico a lo avanzado"
            },
            {
              icon: <FaPlay className="text-3xl" />,
              title: "Práctica Inmediata",
              description: "Código mientras aprendes, sin interrupciones"
            }
          ].map((feature, idx) => (
            <div key={idx} className="bg-gray-900/50 border border-red-900 rounded-lg p-6 hover:border-red-600 transition">
              <div className="text-red-600 mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Learning Path */}
      <section id="learning" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900/50 border-y border-red-900">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">Ruta de Aprendizaje</h2>
          <div className="space-y-4">
            {[
              { level: "Principiante", desc: "Configuración y primeros pasos con Git" },
              { level: "Intermedio", desc: "Ramas, merges y resolución de conflictos" },
              { level: "Avanzado", desc: "Rebase, stash y workflows profesionales" },
              { level: "Experto", desc: "Optimización y mejores prácticas en equipo" }
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-4 bg-gray-900 border border-red-900 rounded-lg p-4 hover:border-red-600 transition">
                <div className="w-12 h-12 bg-red-700 rounded-full flex items-center justify-center font-bold">{idx + 1}</div>
                <div>
                  <h3 className="font-bold text-lg">{item.level}</h3>
                  <p className="text-gray-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section id="community" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16">Únete a Nuestra Comunidad</h2>
        <div className="bg-gradient-to-r from-red-900/20 to-red-800/20 border border-red-900 rounded-lg p-12 text-center">
          <p className="text-2xl font-bold mb-6">
            Miles de desarrolladores ya están aprendiendo Git en Git Academy
          </p>
          <Link to="/editor" className="bg-red-700 hover:bg-red-800 px-8 py-4 rounded-lg font-bold text-lg inline-flex items-center gap-2 transition transform hover:scale-105">
            <FaPlay /> Comienza tu Viaje Ahora
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-red-900 py-12 px-4 sm:px-6 lg:px-8 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <FaGitAlt className="text-red-600" /> Git Academy
              </h3>
              <p className="text-gray-400">Aprende Git de forma interactiva</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Producto</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-red-500 transition">Editor</a></li>
                <li><a href="#" className="hover:text-red-500 transition">Lecciones</a></li>
                <li><a href="#" className="hover:text-red-500 transition">Desafíos</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Comunidad</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-red-500 transition">Forum</a></li>
                <li><a href="#" className="hover:text-red-500 transition">Discord</a></li>
                <li><a href="#" className="hover:text-red-500 transition">GitHub</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Recursos</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-red-500 transition">Documentación</a></li>
                <li><a href="#" className="hover:text-red-500 transition">Blog</a></li>
                <li><a href="#" className="hover:text-red-500 transition">Contacto</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-red-900 pt-8 text-center text-gray-400">
            <p>&copy; 2026 Git Academy. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}