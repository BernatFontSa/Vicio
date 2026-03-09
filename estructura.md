# Estructura del Proyecto - Git Academy

## 📋 Descripción General
Git Academy es una aplicación web full-stack basada en **React** con un servidor **Node.js**. Implementa un editor de código integrado (usando Monaco Editor) con funcionalidades de backend para gestionar usuarios, archivos y correos.

---

## 📁 Estructura de Carpetas

```
git-academy/
├── public/                  # Archivos estáticos y punto de entrada HTML
│   └── index.html          # Archivo HTML principal
│
├── src/                     # Código fuente del frontend (React)
│   ├── index.jsx           # Punto de entrada de la aplicación React
│   ├── style.css           # Estilos globales
│   │
│   └── editor/             # Módulo del editor de código
│       ├── Editor.jsx      # Componente principal del editor
│       ├── index.jsx       # Archivo de exportación del módulo
│       ├── index.module.css # Estilos modulares del editor
│       ├── test.jsx        # Componente de prueba del editor
│       │
│       └── test/           # Directorio con casos de prueba
│           └── 001/        # Caso de prueba #001
│               ├── index.js   # Lógica de JavaScript
│               ├── index.jsx  # Componente React
│               └── style.css  # Estilos específicos
│
├── index.js                # Punto de entrada del servidor Node.js
├── package.json            # Dependencias y scripts del proyecto
├── craco.config.js         # Configuración de Craco (CRA Customization)
├── webpack.config.js       # Configuración de Webpack
└── README.md               # Documentación del proyecto
```

---

## 🔧 Archivos Principales

### **Configuración**
| Archivo | Propósito |
|---------|-----------|
| `package.json` | Define dependencias, scripts y metadatos del proyecto |
| `craco.config.js` | Personaliza Create React App sin ejetar (eject) |
| `webpack.config.js` | Configuración de empaquetado y bundling |

### **Frontend**
| Archivo | Propósito |
|---------|-----------|
| `public/index.html` | HTML principal con Tailwind CSS CDN |
| `src/index.jsx` | Punto de entrada de React |
| `src/style.css` | Estilos globales de la aplicación |
| `src/editor/` | Módulo completo del editor de código Monaco |

### **Backend**
| Archivo | Propósito |
|---------|-----------|
| `index.js` | Servidor Node.js (Express) |

---

## 🛠️ Tecnologías Utilizadas

### **Frontend**
- **React 18.2.0** - Librería UI
- **React Router DOM 6.21.3** - Enrutamiento
- **Redux Toolkit 2.0.1** - Gestión de estado
- **Monaco Editor 4.6.0** - Editor de código integrado
- **React Modal 3.16.1** - Modales/diálogos
- **Styled Components 6.1.8** - CSS-in-JS
- **Tailwind CSS** - Framework CSS (CDN)
- **React Icons 5.0.1** - Iconos
- **React i18next 14.0.0** - Internacionalización

### **Backend**
- **Node.js 20.11.0** - Runtime
- **Express** (implícito en dependencias del servidor)
- **Nodemailer 6.9.8** - Envío de correos
- **Multer 1.4.5** - Manejo de uploads de archivos
- **CORS 2.8.5** - Control de acceso entre dominios
- **Cookie Parser 1.4.6** - Gestión de cookies

### **Herramientas de Desarrollo**
- **Craco** - Personalización de CRA
- **Nodemon 3.0.2** - Recarga automática del servidor
- **Concurrently 8.2.2** - Ejecutar múltiples procesos
- **TypeScript 5.3.3** - Tipado estático

---

## 📦 Módulos Clave

### **Editor (`src/editor/`)**
Componente especializado para edición de código:
- `Editor.jsx` - Componente principal que integra Monaco Editor
- `test.jsx` - Component de prueba funcional
- `test/001/` - Primer caso de prueba del editor

---

## ▶️ Scripts Disponibles

```bash
npm start  # Inicia Craco (React) y Nodemon (Node.js) en paralelo
```

---

## 🎯 Flujo de la Aplicación

1. **Inicio**: `public/index.html` carga la aplicación
2. **Frontend**: `src/index.jsx` monta el componente React en el DOM
3. **Enrutamiento**: React Router controla la navegación
4. **Backend**: `index.js` ejecuta el servidor Node.js en paralelo
5. **Editor**: Módulo `src/editor/` proporciona funcionalidad de edición de código

---

## 📝 Notas Importantes

- La aplicación ejecuta **frontend y backend simultáneamente** con `concurrently`
- Usa **módulos CSS** en el editor para evitar conflictos de estilos
- **Tailwind CSS** se carga via CDN en el HTML principal
- El servidor Node.js puede gestionar **uploads de archivos** y **envío de emails**
- **Redux Toolkit** centraliza la gestión de estado de la aplicación
