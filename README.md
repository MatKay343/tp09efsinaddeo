# Instagram Cat Clone — React Native + Expo

Trabajo Práctico: clon móvil de Instagram utilizando React Native y Expo, con contenido dinámico de gatos obtenido desde CATAAS.

## Referencia visual

Figma utilizado como guía visual:
https://www.figma.com/es-es/comunidad/file/1279165421771743146/instagram-app-ui-free-ui-kit-recreated

## Tecnologías

- React Native
- Expo SDK 57
- React Navigation Native Stack
- Axios
- React Hooks (`useState`, `useEffect`, `useCallback`)
- FlatList
- SafeAreaView de `react-native-safe-area-context`
- Expo StatusBar

La API utilizada es CATAAS. Su documentación pública expone `GET /api/cats` y permite solicitar una cantidad mediante `limit`.

## Inicialización

Requisitos recomendados: Node.js 22.13.x o superior para Expo SDK 57.

```bash
npm install
npx expo start
```

Después se puede abrir el proyecto con Expo Go, un emulador o un dispositivo configurado.

## Estructura de `app/`

```text
app/
├── components/
│   ├── Header.jsx
│   ├── PostActions.jsx
│   └── PostCard.jsx
├── navigation/
│   └── AppNavigator.jsx
├── screens/
│   ├── HomeScreen.jsx
│   ├── PostDetailScreen.jsx
│   └── ProfileScreen.jsx
├── services/
│   └── catApi.js
└── styles/
    └── globalStyles.js
```

## Componentes y props

### Header
Representa la barra superior del feed. Recibe `onProfile` para permitir la navegación hacia el perfil.

### PostCard
Componente reutilizable del feed. Recibe `post`, `onPress` y `onProfile`. El objeto `post` contiene el identificador, URL de imagen, avatar, usuario, localización, likes y caption.

El estado de Like y contador se mantiene localmente en cada publicación mediante `useState`.

### PostActions
Barra de acciones reutilizable. Recibe `liked` y `onLike`. No contiene datos de negocio de la API.

## Estados y Hooks

### HomeScreen
- `posts`: lista de publicaciones obtenidas desde CATAAS.
- `loading`: controla el estado de carga inicial.
- `error`: indica si falló la petición.
- `useEffect`: dispara la carga inicial.
- `useCallback`: estabiliza la función de petición.

### PostCard
- `liked`: indica si la publicación está marcada como Me gusta.
- `likes`: mantiene el contador visible y permite incrementarlo/decrementarlo inmediatamente.

### PostDetailScreen
- `liked`: estado local del Like.
- `likes`: contador local del Like.

### ProfileScreen
No necesita un estado propio para el funcionamiento principal. Recibe la colección de posts mediante parámetros de navegación y la muestra mediante `FlatList` con `numColumns={3}`.

## Consumo de API

La petición se realiza con Axios en `app/services/catApi.js`:

```text
GET https://cataas.com/api/cats?limit=15
```

El feed utiliza 15 registros, superando el mínimo solicitado de 10.

## Rendimiento

El feed principal se renderiza exclusivamente con `FlatList`.

Se configuraron además:

- `initialNumToRender={4}`
- `maxToRenderPerBatch={5}`
- `windowSize={7}`

El perfil utiliza otra `FlatList` con `numColumns={3}` para formar el mosaico.

## Navegación

```text
Home
 ├── PostCard → PostDetail
 └── Header/Avatar → Profile

PostDetail
 └── botón de perfil → Profile

Profile
 └── imagen del mosaico → PostDetail
```

La navegación utiliza `@react-navigation/native` y `@react-navigation/native-stack`.

## Diseño

Todos los estilos visuales de los componentes se concentran en `app/styles/globalStyles.js` y se generan mediante `StyleSheet.create()`.

El proyecto busca replicar la estética de Instagram mediante fondo blanco, bordes sutiles, tipografía compacta, avatar circular, barra de acciones y cuadrícula de tres columnas.

## Activos del sistema

El proyecto declara en `app.json`:

- `assets/icon.png` como icono nativo.
- `assets/splash.png` como SplashScreen.
- StatusBar oscura sobre cabecera blanca.

Los archivos son reemplazables por versiones finales diseñadas en Figma.

## Checklist

- [x] Barra de navegación superior.
- [x] Feed dinámico con FlatList.
- [x] Más de 10 registros obtenidos asíncronamente.
- [x] Axios + useEffect.
- [x] StyleSheet.create().
- [x] TouchableOpacity.
- [x] Feed → Detalle → Perfil.
- [x] Perfil con FlatList de 3 columnas.
- [x] SafeAreaView.
- [x] StatusBar personalizada.
- [x] Configuración de icono y SplashScreen.
- [x] Figma incluido como referencia.

## Nota para la entrega

No incluir `node_modules/` en GitHub. Se instala nuevamente ejecutando `npm install`.
