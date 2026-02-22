# ChatBot App — Angular 21 + Tailwind CSS

Interfaz de chatbot construida con Angular 21 y Tailwind CSS, lista para conectarse a una API externa.

---

## Tabla de contenidos

- [Requisitos previos](#-requisitos-previos)
- [Instalación](#-instalación)
- [Estructura del proyecto](#-estructura-del-proyecto)
- [Arquitectura de componentes](#-arquitectura-de-componentes)
- [Servicios](#-servicios)
- [Modelos de datos](#-modelos-de-datos)
- [Guía de componentes](#-guía-de-componentes)
- [Cómo conectar la API real](#-cómo-conectar-la-api-real)
- [Scripts disponibles](#-scripts-disponibles)
- [Tecnologías utilizadas](#-tecnologías-utilizadas)

---

## Requisitos previos

Antes de comenzar asegúrate de tener instalado:

| Herramienta | Versión mínima | Cómo verificar   |
| ----------- | -------------- | ---------------- |
| Node.js     | 18.19+         | `node --version` |
| npm         | 9+             | `npm --version`  |
| Angular CLI | 21             | `ng version`     |

### Instalar Angular CLI globalmente

```bash
npm install -g @angular/cli@21
```

---

## Instalación

### 1. Clonar o crear el proyecto

```bash
ng new chatbot-app
cd chatbot-app
```

Opciones al crear el proyecto:

- **Stylesheet format** → `CSS`
- **Server-Side Rendering (SSR)** → `No`

### 2. Instalar Tailwind CSS

```bash
npm install tailwindcss @tailwindcss/postcss postcss --save-dev
```

### 3. Configurar PostCSS

Crea el archivo `.postcssrc.json` en la raíz del proyecto:

```json
{
  "plugins": {
    "@tailwindcss/postcss": {}
  }
}
```

### 4. Configurar los estilos globales

En `src/styles.css`, reemplaza el contenido con:

```css
@import 'tailwindcss';
```

### 5. Generar los componentes y servicios

```bash
# Layout
ng generate component components/layout/navbar --standalone
ng generate component components/layout/sidebar --standalone
ng generate component components/layout/footer --standalone
ng generate component components/layout/main-layout --standalone

# Chat
ng generate component components/chat/chat-window --standalone
ng generate component components/chat/message-bubble --standalone
ng generate component components/chat/chat-input --standalone

# Servicio
ng generate service services/chat
```

### 6. Levantar el servidor de desarrollo

```bash
ng serve
```

La app estará disponible en: **http://localhost:4200**

---

## Estructura del proyecto

```
chatbot-app/
│
├── src/
│   ├── app/
│   │   │
│   │   ├── components/
│   │   │   │
│   │   │   ├── layout/                         # Componentes del esqueleto de la app
│   │   │   │   ├── navbar/
│   │   │   │   │   ├── navbar.component.ts     # Barra de navegación superior
│   │   │   │   │   └── navbar.component.html
│   │   │   │   │
│   │   │   │   ├── sidebar/
│   │   │   │   │   ├── sidebar.component.ts    # Panel lateral con historial de chats
│   │   │   │   │   └── sidebar.component.html
│   │   │   │   │
│   │   │   │   ├── footer/
│   │   │   │   │   └── footer.component.ts     # Pie de página (template inline)
│   │   │   │   │
│   │   │   │   └── main-layout/
│   │   │   │       ├── main-layout.component.ts    # Esqueleto principal de la app
│   │   │   │       └── main-layout.component.html
│   │   │   │
│   │   │   └── chat/                           # Componentes del chat
│   │   │       ├── chat-window/
│   │   │       │   ├── chat-window.component.ts    # Contenedor principal del chat
│   │   │       │   └── chat-window.component.html
│   │   │       │
│   │   │       ├── message-bubble/
│   │   │       │   ├── message-bubble.component.ts     # Burbuja individual de mensaje
│   │   │       │   └── message-bubble.component.html
│   │   │       │
│   │   │       └── chat-input/
│   │   │           ├── chat-input.component.ts     # Campo de texto para escribir
│   │   │           └── chat-input.component.html
│   │   │
│   │   ├── models/
│   │   │   └── message.model.ts                # Interfaces y tipos de datos
│   │   │
│   │   ├── services/
│   │   │   └── chat.service.ts                 # Lógica del chat y conexión a la API
│   │   │
│   │   ├── app.component.ts                    # Componente raíz
│   │   ├── app.config.ts                       # Configuración de la app (providers)
│   │   └── app.routes.ts                       # Definición de rutas
│   │
│   ├── styles.css                              # Estilos globales + import de Tailwind
│   └── main.ts                                 # Punto de entrada de la aplicación
│
├── .postcssrc.json                             # Configuración de PostCSS para Tailwind
├── angular.json                                # Configuración del workspace Angular
├── package.json                                # Dependencias del proyecto
├── tsconfig.json                               # Configuración de TypeScript
└── README.md
```

---

## Arquitectura de componentes

El siguiente diagrama muestra cómo se relacionan los componentes entre sí:

```
AppComponent
└── MainLayoutComponent
    ├── NavbarComponent          → Barra superior fija
    ├── SidebarComponent         → Panel lateral colapsable
    │   └── [lista de chats]     → Items del historial
    ├── ChatWindowComponent      → Área principal del chat
    │   ├── MessageBubbleComponent (×N)  → Cada mensaje
    │   └── ChatInputComponent   → Campo de escritura
    └── FooterComponent          → Pie de página fijo
```

### Flujo de datos

```
Usuario escribe → ChatInputComponent
                      ↓ (output: messageSent)
               ChatWindowComponent
                      ↓ (llama a)
                 ChatService
                      ↓ (actualiza signal: messages)
               ChatWindowComponent
                      ↓ (pasa por @for)
             MessageBubbleComponent
```

---

## Servicios

### `ChatService` (`src/app/services/chat.service.ts`)

El servicio central de la aplicación. Administra el estado de los mensajes y la comunicación con la API.

| Propiedad / Método     | Tipo                | Descripción                                  |
| ---------------------- | ------------------- | -------------------------------------------- |
| `messages`             | `Signal<Message[]>` | Lista reactiva de mensajes del chat activo   |
| `isTyping`             | `Signal<boolean>`   | Controla el indicador "escribiendo..."       |
| `sendMessage(content)` | `void`              | Envía un mensaje y obtiene respuesta del bot |
| `clearMessages()`      | `void`              | Limpia el historial del chat activo          |

---

## Modelos de datos

### `Message` (`src/app/models/message.model.ts`)

```typescript
export type MessageRole = 'user' | 'bot';

export interface Message {
  id: number; // Identificador único del mensaje
  role: MessageRole; // Quién envió el mensaje: 'user' o 'bot'
  content: string; // Texto del mensaje
  timestamp: Date; // Fecha y hora de envío
}
```

### `Chat` (definido en `SidebarComponent`)

```typescript
interface Chat {
  id: number; // Identificador único del chat
  title: string; // Título o nombre de la conversación
  preview: string; // Vista previa del último mensaje
  date: string; // Fecha legible (ej: 'Hoy', 'Ayer')
}
```

---

## Guía de componentes

### `NavbarComponent`

Barra de navegación fija en la parte superior. Muestra el logo de la app y el avatar del usuario.

**No recibe inputs ni emite outputs.** Es un componente presentacional puro.

---

### `SidebarComponent`

Panel lateral que muestra el historial de conversaciones. Puede colapsarse para dar más espacio al chat.

**Estado interno (signals):**

- `selectedChatId` → ID del chat seleccionado actualmente
- `isCollapsed` → Si el sidebar está colapsado o expandido

**Datos mock actuales:**

```typescript
chats: Chat[] = [
  { id: 1, title: 'Consulta sobre Angular', preview: '¿Cómo funciona el routing?', date: 'Hoy' },
  // ...
];
```

> Estos datos deberán reemplazarse con una llamada a la API cuando esté disponible.

---

### `ChatWindowComponent`

El contenedor principal del chat. Orquesta la lista de mensajes y el scroll automático.

**Usa:**

- `ChatService` → para leer y enviar mensajes
- `viewChild` → para hacer referencia al contenedor del scroll
- `effect()` → para hacer scroll automático al llegar mensajes nuevos

---

### `MessageBubbleComponent`

Muestra un único mensaje. Cambia su apariencia según si el mensaje es del usuario o del bot.

**Input:**

```typescript
message = input.required<Message>();
```

**Comportamiento visual:**

- Mensajes del **usuario** → alineados a la derecha, fondo índigo
- Mensajes del **bot** → alineados a la izquierda, fondo gris oscuro

---

### `ChatInputComponent`

Campo de escritura con soporte para enviar con `Enter` o con el botón.

**Output:**

```typescript
messageSent = output<string>();
```

**Atajos de teclado:**

- `Enter` → Enviar mensaje
- `Shift + Enter` → Salto de línea dentro del mensaje

---

## 🔌 Cómo conectar la API real

Cuando tu API esté lista, **solo necesitas modificar `chat.service.ts`**. El resto de la app no cambia.

### Paso 1: Configurar `HttpClient`

En `src/app/app.config.ts`, agrega el provider de HTTP:

```typescript
import { provideHttpClient } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [provideHttpClient()],
};
```

### Paso 2: Actualizar el servicio

```typescript
import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Message } from '../models/message.model';

@Injectable({ providedIn: 'root' })
export class ChatService {
  private http = inject(HttpClient);
  private apiUrl = 'https://tu-api.com/chat'; //  Cambia esta URL

  messages = signal<Message[]>([]);
  isTyping = signal(false);
  private nextId = 1;

  sendMessage(content: string) {
    // 1. Agregar mensaje del usuario
    const userMessage: Message = {
      id: this.nextId++,
      role: 'user',
      content,
      timestamp: new Date(),
    };
    this.messages.update((msgs) => [...msgs, userMessage]);
    this.isTyping.set(true);

    // 2. Llamar a la API real
    this.http.post<{ response: string }>(this.apiUrl, { message: content }).subscribe({
      next: (res) => {
        const botMessage: Message = {
          id: this.nextId++,
          role: 'bot',
          content: res.response, // 👈 Ajusta según la estructura de tu API
          timestamp: new Date(),
        };
        this.messages.update((msgs) => [...msgs, botMessage]);
        this.isTyping.set(false);
      },
      error: (err) => {
        console.error('Error al llamar a la API:', err);
        this.isTyping.set(false);
        // Aquí puedes mostrar un mensaje de error al usuario
      },
    });
  }

  clearMessages() {
    this.messages.set([]);
  }
}
```

> 💡 **Solo cambia `res.response`** por el campo real que devuelva tu API. Por ejemplo si tu API devuelve `{ text: "..." }` entonces usa `res.text`.

---

## Scripts disponibles

| Comando                        | Descripción                                                  |
| ------------------------------ | ------------------------------------------------------------ |
| `ng serve`                     | Levanta el servidor de desarrollo en `http://localhost:4200` |
| `ng build`                     | Compila la app para producción en la carpeta `dist/`         |
| `ng build --watch`             | Compila en modo watch (se recompila al guardar)              |
| `ng generate component nombre` | Genera un nuevo componente standalone                        |
| `ng generate service nombre`   | Genera un nuevo servicio                                     |
| `ng lint`                      | Ejecuta el linter del proyecto                               |

---

## Tecnologías utilizadas

| Tecnología                              | Versión | Uso                          |
| --------------------------------------- | ------- | ---------------------------- |
| [Angular](https://angular.dev)          | 21      | Framework principal          |
| [Tailwind CSS](https://tailwindcss.com) | 4       | Estilos utilitarios          |
| TypeScript                              | 5.x     | Lenguaje de programación     |
| RxJS                                    | 7.x     | Manejo de observables (HTTP) |

### Conceptos clave de Angular 21 utilizados

- **Componentes Standalone** → Sin necesidad de `NgModule`
- **Signals** (`signal`, `computed`, `effect`) → Sistema de reactividad moderno
- **`input()` y `output()`** → Nueva API para props y eventos entre componentes
- **`viewChild()`** → Referencia a elementos del DOM
- **`@for` y `@if`** → Nueva sintaxis de control de flujo en templates
- **`inject()`** → Inyección de dependencias funcional

---

## Notas de desarrollo

- Los **datos del sidebar** (historial de chats) son mock por ahora. Cuando la API esté lista, se deberá crear un endpoint para listar las conversaciones del usuario y actualizar `SidebarComponent` para consumirlo.
- El **scroll automático** al último mensaje se maneja con `effect()` en `ChatWindowComponent`, que reacciona automáticamente cada vez que el signal `messages` cambia.
- El indicador **"escribiendo..."** se controla con el signal `isTyping` en `ChatService`. Se activa al enviar un mensaje y se desactiva cuando llega la respuesta.

---

Con los cambios el flujo completo queda así:

```
➕ Nuevo chat  →  createNewChat()  →  se agrega al signal chats[]
                                   →  se selecciona automáticamente

🖱️ Click chat  →  selectChat(id)  →  activeChat() se recalcula
                                   →  messages() se recalcula
                                   →  ChatWindow muestra los mensajes

❌ Borrar chat  →  deleteChat(id)  →  se filtra del signal chats[]
                                   →  si era el activo, selecciona el siguiente
                                   →  si no quedan chats, muestra pantalla vacía

💬 Enviar msg  →  sendMessage()   →  agrega mensaje al chat activo
                                   →  si es el primero, el título se actualiza
                                   →  la preview del sidebar se actualiza
```
