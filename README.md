# JO-3d-library

Aplicación web completa para modelado 3D de estructuras metálicas (herrería) con precisión milimétrica.

## 🚀 Características

### Visor 3D Interactivo
- **Motor 3D**: React Three Fiber + Three.js
- **Navegación**: Rotación, pan y zoom con OrbitControls
- **Iluminación**: Sistema de luces con sombras
- **Cuadrícula**: Grid del suelo con toggle para mostrar/ocultar
- **Transformación**: Mover, rotar y escalar objetos en tiempo real

### Tipos de Estructuras
El sistema soporta múltiples tipos de estructuras metálicas:

#### Puertas
- Puerta Simple
- Puerta con Travesaños
- Puerta con Ventana
- Puerta Doble
- Puerta Corrediza

#### Portones
- Portón Abatible
- Portón Corredizo

#### Canceles
- Cancel Corredizo
- Cancel Telescópico
- Cancel Basculante
- Cancel a Cuadros

#### Barandas
- Baranda Simple
- Baranda con Barrotes
- Baranda Recta
- Baranda Angular
- Baranda de Balcón

#### Escaleras
- Escalera Simple
- Escalera de Caracol
- Escalera Mixta
- Escalera Exterior
- Escalera en Hélice

#### Rejas
- Reja de Ventana
- Reja Decorativa
- Reja de Seguridad
- Reja de Balcón

#### Techos
- Techo Simple
- Techo Dos Aguas
- Techo Corredizo
- Quincho Metálico
- Estructura Piscina

#### Pérgolas
- Pérgola Simple
- Pérgola Adosada
- Pérgola Autoportante
- Pérgola para Toldo

#### Mezanninas
- Mezannina Simple
- Mezannina con Baranda

#### Soportes
- Soporte Aire Acondicionado
- Soporte de Tanque
- Estructura de Soporte

#### Decorativos
- Marco
- Macetero
- Fuente
- Arco Decorativo

#### Muebles Metálicos
- Cama Metálica
- Mesa Metálica
- Silla Metálica
- Estante/Rack
- Góndola Metálica
- Exhibidor
- Perchero

#### Cercas y Cerramientos
- Cerca Perimetral
- Cerramiento de Balcón
- Fachada Metálica
- Marquesina

### Sistema de Materiales
- **Acero (Steel)**: Metalness 0.3, Roughness 0.4
- **Hierro (Iron)**: Metalness 0.2, Roughness 0.5
- **Aluminio (Aluminum)**: Metalness 0.25, Roughness 0.4
- **Personalizado (Custom)**: Metalness 0.1, Roughness 0.3

### Tipos de Geometrías
- **Box**: Cajas y rectángulos
- **Cylinder**: Cilindros y tubos sólidos
- **Torus**: Anillos y arcos
- **Tube**: Tubos huecos
- **Sphere**: Esferas

### Sistema de Medidas
- **Unidades soportadas**: Milímetros (mm), Centímetros (cm), Metros (m), Pulgadas (in)
- **Conversión automática**: Entre unidades diferentes
- **Precisión**: Trabajo interno en mm para máxima precisión

## 🛠️ Tecnologías Utilizadas

### Core
- **Next.js 16** - Framework de React con App Router
- **React 19** - Biblioteca de UI
- **TypeScript 5** - Tipado estático

### 3D
- **Three.js 0.160.0** - Motor 3D
- **@react-three/fiber 9.5.0** - React renderer para Three.js
- **@react-three/drei 10.7.7** - Helpers y controles para R3F

### UI y Estilos
- **Tailwind CSS 4** - Framework de CSS
- **shadcn/ui** - Componentes de UI pre-construidos
- **Lucide React** - Iconos

### Backend
- **Prisma ORM** - ORM para base de datos
- **Next.js API Routes** - API integrada

## 📦 Instalación

```bash
# Instalar dependencias
bun install

# O si usas npm
npm install

# O si usas yarn
yarn install
```

## 🚀 Ejecutar en Desarrollo

```bash
# Con bun
bun run dev

# Con npm
npm run dev

# Con yarn
yarn dev
```

La aplicación estará disponible en `http://localhost:3000`

## 🔧 Scripts Disponibles

```bash
# Desarrollo
bun run dev          # Inicia servidor de desarrollo

# Construcción
bun run build        # Construye para producción

# Producción
bun run start        # Ejecuta versión de producción

# Linting
bun run lint         # Ejecuta ESLint

# Base de datos (Prisma)
bun run db:push      # Sincroniza esquema con DB
bun run db:generate  # Genera Prisma Client
bun run db:migrate   # Ejecuta migraciones
bun run db:reset     # Resetea la base de datos
```

## 📁 Estructura del Proyecto

```
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/               # API Routes
│   │   │   ├── parse-structure/ # API para generar estructuras
│   │   │   └── route.ts        # API general
│   │   ├── globals.css        # Estilos globales
│   │   ├── layout.tsx         # Layout principal
│   │   └── page.tsx           # Página principal
│   ├── components/            # Componentes React
│   │   ├── ui/                # Componentes shadcn/ui
│   │   └── Scene3D.tsx        # Visor 3D principal
│   ├── hooks/                 # Custom React Hooks
│   ├── lib/                   # Utilidades y librerías
│   │   ├── db.ts             # Cliente Prisma
│   │   └── utils.ts          # Funciones utilitarias
│   └── ...
├── prisma/
│   └── schema.prisma         # Esquema de base de datos
├── public/                   # Archivos estáticos
├── .gitignore               # Archivos ignorados por Git
├── package.json             # Dependencias del proyecto
├── tsconfig.json            # Configuración de TypeScript
├── tailwind.config.ts       # Configuración de Tailwind CSS
├── next.config.ts           # Configuración de Next.js
└── Caddyfile                # Configuración de Caddy
```

## 🎨 Configuración del Visor 3D

### Cámara
- **Tipo**: PerspectiveCamera
- **Posición inicial**: [2, 0.5, 3]
- **FOV**: 50 grados
- **Rango de zoom**: 1m - 50m

### Iluminación
- **Luz Ambiental**: Intensidad 1.0
- **Luz Direccional**: Intensidad 1.5 con sombras (1024×1024)
- **Luces Puntuales**: 2 luces de relleno (1.0 y 0.5)

### Controles de Navegación (OrbitControls)
- **Damping**: Habilitado (factor 0.05)
- **Distancia mínima**: 1m
- **Distancia máxima**: 50m
- **Ángulo polar máximo**: 90° (no va bajo el suelo)

### Cuadrícula
- **Tamaño de celda**: 0.5m (50cm)
- **Secciones**: Cada 5 celdas (2.5m)
- **Colores**: Gris medio (#6b7280) y gris oscuro (#374151)
- **Infinita**: Se extiende visualmente

### Sistema de Unidades
- **Unidad interna**: Milímetros (mm)
- **Unidad Three.js**: Metros (1 unidad = 1m)
- **Conversión**: Automática (divide por 1000)

## 🔑 Características Técnicas

### Sistema de Sombras
- Luz direccional principal con `castShadow`
- Objetos con `castShadow` y `receiveShadow`
- Resolución de sombras: 1024×1024 píxeles

### Materiales PBR
- **Tipo**: meshStandardMaterial
- **Metalness**: 0.1 - 0.3 según tipo de metal
- **Roughness**: 0.3 - 0.5 según tipo de metal
- **Emissive**: 10% del color base para visibilidad en sombras

### Transformación de Objetos
- **Modos**: Mover (translate), Rotar (rotate), Escalar (scale)
- **Gizmos**: Visuales y interactivos
- **Actualización en tiempo real**: Sincronización con estado React

### SSR/CSR
- **'use client'**: Habilita hooks y eventos
- **Dynamic import**: Carga perezosa del visor 3D
- **SSR-safe**: Evita errores de hidratación

## 📝 Notas de Desarrollo

### Agregar Nuevas Estructuras
Para agregar un nuevo tipo de estructura:

1. Agregar el ID y nombre en `STRUCTURE_TYPES` en `src/app/api/parse-structure/route.ts`
2. Implementar la lógica de generación en la función `generateStructure`
3. Definir posiciones, dimensiones y rotaciones de los componentes

### Sistema de Materiales
Los materiales están definidos en `Scene3D.tsx`:
- `getMetallic()`: Retorna valor de metalness (0.1-0.3)
- `getRoughness()`: Retorna valor de roughness (0.3-0.5)

### Eventos del Visor 3D
- `onClick`: Selección de objetos
- `onPointerDown`: Activación de transformación
- `onObjectChange`: Actualización en tiempo real

## 🚧 Limitaciones Actuales

- Máximo ~200 objetos para buen rendimiento
- Solo una luz con sombras (por rendimiento)
- Sin texturas (solo colores sólidos)
- Sin animaciones de objetos
- Sin física o colisiones

## 🔄 Futuras Mejoras

### Para Escalabilidad
- Implementar instancing para objetos similares
- Level of Detail (LOD) para objetos lejanos
- Occlusion culling

### Para Realismo
- Texturas metálicas PBR
- Environment map para reflexiones
- Post-processing (bloom, depth of field)

### Para Funcionalidad
- Snapping a grid
- Agrupamiento de objetos
- Copiar/pegar/duplicar
- Undo/redo
- Exportar/importar proyectos

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 👤 Autor

Desarrollado para modelado 3D de estructuras metálicas (herrería).

---

**JO-3d-library** - Modelado 3D Profesional para Herrería
