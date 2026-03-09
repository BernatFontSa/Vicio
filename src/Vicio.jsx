import React from 'react';
import { FaPhone, FaMapMarkerAlt, FaShoppingCart, FaStar, FaFire, FaUtensils, FaClock, FaInstagram, FaFacebook, FaTwitter } from 'react-icons/fa';

export default function Vicio() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header Navigation */}
      <header className="fixed w-full top-0 z-50 bg-black/90 backdrop-blur border-b border-red-700">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <FaFire className="text-3xl text-red-600" />
            <span className="text-2xl font-bold text-red-600">VICIO</span>
          </div>
          <div className="hidden md:flex gap-8">
            <a href="#menu" className="hover:text-red-500 transition">Menú</a>
            <a href="#ubicaciones" className="hover:text-red-500 transition">Ubicaciones</a>
            <a href="#experiencias" className="hover:text-red-500 transition">Experiencias</a>
            <a href="#contacto" className="hover:text-red-500 transition">Contacto</a>
          </div>
          <button className="bg-red-600 hover:bg-red-700 px-6 py-2 rounded-lg font-bold transition flex items-center gap-2">
            <FaShoppingCart /> Pedir Ahora
          </button>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-red-950 to-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 right-10 text-6xl text-red-900">🍔</div>
          <div className="absolute bottom-20 left-5 text-5xl text-red-900">🔥</div>
          <div className="absolute top-1/2 right-1/4 text-7xl text-red-900">🍟</div>
        </div>
        
        <div className="relative z-10 text-center max-w-4xl">
          <h1 className="text-6xl md:text-8xl font-bold mb-6 text-red-600">
            PURA
            <br />
            ADICCIÓN
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8">
            Las mejores hamburguesas artesanales de la ciudad. Cada bocado es un vicio que querrás repetir.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-red-600 hover:bg-red-700 px-10 py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-2 transition transform hover:scale-105">
              <FaShoppingCart /> Ordena Ahora
            </button>
            <button className="border-2 border-red-600 hover:bg-red-600/20 px-10 py-4 rounded-lg font-bold text-lg transition">
              Ver Menú
            </button>
          </div>
        </div>
      </section>

      {/* Menu Destacado */}
      <section id="menu" className="py-20 px-4 sm:px-6 lg:px-8 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4">Nuestras Especialidades</h2>
            <p className="text-gray-400 text-lg">Cada hamburguesa hecha con ingredientes premium y pasión</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                nombre: "La Adictiva",
                desc: "Doble carne, queso derretido, bacon crujiente, cebolla caramelizada",
                precio: "$12.99",
                icon: "🔥"
              },
              {
                nombre: "Vicio Clásico",
                desc: "Carne Premium, queso cheddar, lechuga, tomate y salsa especial",
                precio: "$10.99",
                icon: "⭐"
              },
              {
                nombre: "Picante Extremo",
                desc: "Carne picante, jalapeños, cebolla roja, salsa ghost pepper",
                precio: "$13.99",
                icon: "🌶️"
              },
              {
                nombre: "Gourmet Black",
                desc: "Carne de res wagyu, queso brie, cebolla caramelizada, trufa",
                precio: "$18.99",
                icon: "👑"
              },
              {
                nombre: "El Vegano",
                desc: "Hamburguesa vegana premium con verduras frescas y mayo vegana",
                precio: "$11.99",
                icon: "🌱"
              },
              {
                nombre: "Doble Vicio",
                desc: "Doble porción de carne, doble queso, todos los aderezos",
                precio: "$16.99",
                icon: "💥"
              }
            ].map((item, idx) => (
              <div key={idx} className="bg-gradient-to-br from-gray-900 to-black border border-red-700 rounded-lg p-6 hover:border-red-500 transition transform hover:scale-105">
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="text-2xl font-bold mb-2 text-red-500">{item.nombre}</h3>
                <p className="text-gray-400 mb-4">{item.desc}</p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-red-600">{item.precio}</span>
                  <button className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded transition">
                    Añadir
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ubicaciones */}
      <section id="ubicaciones" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black to-red-950">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-16">Nuestras Sucursales</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                nombre: "Centro",
                dirección: "Av. Principal 123",
                telefono: "+1 (555) 001-1234",
                horario: "11:00 - 23:00"
              },
              {
                nombre: "Plaza Mayor",
                dirección: "Calle 5ta Avenida 456",
                telefono: "+1 (555) 002-5678",
                horario: "11:00 - 23:00"
              },
              {
                nombre: "Zona Este",
                dirección: "Carrera 10 # 789",
                telefono: "+1 (555) 003-9012",
                horario: "12:00 - 00:00"
              }
            ].map((loc, idx) => (
              <div key={idx} className="bg-black border border-red-700 rounded-lg p-6 hover:border-red-500 transition">
                <h3 className="text-2xl font-bold text-red-600 mb-4">{loc.nombre}</h3>
                <div className="space-y-3 text-gray-400">
                  <div className="flex items-center gap-3">
                    <FaMapMarkerAlt className="text-red-600" />
                    <span>{loc.dirección}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <FaPhone className="text-red-600" />
                    <span>{loc.telefono}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <FaClock className="text-red-600" />
                    <span>{loc.horario}</span>
                  </div>
                </div>
                <button className="w-full mt-6 bg-red-600 hover:bg-red-700 py-2 rounded transition">
                  Ir a Google Maps
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experiencias */}
      <section id="experiencias" className="py-20 px-4 sm:px-6 lg:px-8 bg-black">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-16">¿Por Qué Elegir Vicio?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                icon: <FaUtensils className="text-4xl text-red-600" />,
                titulo: "Ingredientes Premium",
                desc: "Seleccionamos solo los mejores ingredientes frescos cada día"
              },
              {
                icon: <FaFire className="text-4xl text-red-600" />,
                titulo: "Preparación Artesanal",
                desc: "Cada hamburguesa se prepara a mano con pasión y dedicación"
              },
              {
                icon: <FaStar className="text-4xl text-red-600" />,
                titulo: "Variedad Infinita",
                desc: "Desde clásicas hasta gourmet, tenemos para todos los gustos"
              },
              {
                icon: <FaClock className="text-4xl text-red-600" />,
                titulo: "Servicio Rápido",
                desc: "Preparamos tu orden en minutos sin sacrificar la calidad"
              }
            ].map((item, idx) => (
              <div key={idx} className="bg-gradient-to-br from-gray-900 to-black border border-red-700 rounded-lg p-8 hover:border-red-500 transition">
                <div className="mb-4">{item.icon}</div>
                <h3 className="text-2xl font-bold mb-3">{item.titulo}</h3>
                <p className="text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonios */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-red-950/20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-16">Lo Que Nuestros Clientes Dicen</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                nombre: "Juan García",
                estrella: 5,
                texto: "Las mejores hamburguesas que he probado en la ciudad. ¡Volvería todos los días!"
              },
              {
                nombre: "María López",
                estrella: 5,
                texto: "Servicio excelente, comida deliciosa y ambiente increíble. Muy recomendado!"
              },
              {
                nombre: "Carlos Moreno",
                estrella: 5,
                texto: "Vicio se convirtió en mi lugar favorito. Intenté resistirme pero es un vicio!"
              }
            ].map((test, idx) => (
              <div key={idx} className="bg-black border border-red-700 rounded-lg p-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(test.estrella)].map((_, i) => (
                    <FaStar key={i} className="text-yellow-500" />
                  ))}
                </div>
                <p className="text-gray-400 mb-4 italic">"{test.texto}"</p>
                <p className="font-bold text-red-600">- {test.nombre}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black border-y border-red-700">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Recibe Ofertas Especiales</h2>
          <p className="text-gray-400 mb-8">Suscríbete a nuestro newsletter y obtén descuentos exclusivos</p>
          <div className="flex flex-col sm:flex-row gap-2">
            <input 
              type="email" 
              placeholder="tu@email.com"
              className="flex-1 px-6 py-3 rounded-lg bg-gray-900 border border-red-700 text-white placeholder-gray-500 focus:border-red-500 outline-none"
            />
            <button className="bg-red-600 hover:bg-red-700 px-8 py-3 rounded-lg font-bold transition">
              Suscribir
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-black border-t border-red-700">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <FaFire className="text-2xl text-red-600" />
                <span className="text-2xl font-bold text-red-600">VICIO</span>
              </div>
              <p className="text-gray-400">La hamburguesa que se convierte en adicción</p>
            </div>
            <div>
              <h4 className="font-bold text-red-600 mb-4">Menú</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-red-500 transition">Hamburguesas</a></li>
                <li><a href="#" className="hover:text-red-500 transition">Acompañamientos</a></li>
                <li><a href="#" className="hover:text-red-500 transition">Bebidas</a></li>
                <li><a href="#" className="hover:text-red-500 transition">Postres</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-red-600 mb-4">Síguenos</h4>
              <div className="flex gap-4">
                <a href="#" className="text-gray-400 hover:text-red-500 transition">
                  <FaInstagram className="text-2xl" />
                </a>
                <a href="#" className="text-gray-400 hover:text-red-500 transition">
                  <FaFacebook className="text-2xl" />
                </a>
                <a href="#" className="text-gray-400 hover:text-red-500 transition">
                  <FaTwitter className="text-2xl" />
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-red-600 mb-4">Contacto</h4>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center gap-2">
                  <FaPhone className="text-red-600" />
                  <span>+1 (555) 001-1234</span>
                </li>
                <li className="flex items-center gap-2">
                  <FaMapMarkerAlt className="text-red-600" />
                  <span>Multiple Ubicaciones</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-red-700 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Vicio Hamburgueserías. Todos los derechos reservados.</p>
            <p className="mt-2 text-sm">Desarrollado con pasión 🔥</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
