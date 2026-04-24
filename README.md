# Tumi — Gestor de Transacciones PayIn

Aplicación React Native para crear, consultar y revisar transacciones PayIn.

---

## Inicio rápido

```bash
npm install
cd ios && pod install && cd ..  # solo iOS

npm run ios       # o
npm run android
```

Requiere Node 22+.

---

## Arquitectura

El proyecto aplica una arquitectura en capas inspirada en Clean Architecture, organizada por feature.

```
App.tsx
└─ src/
   ├─ core/               Constantes, tokens de tema, utilidades puras
   ├─ domain/             Entidades e interfaces de repositorio (sin dependencias)
   ├─ infrastructure/     Cliente HTTP, servicio mock, repositorios concretos
   ├─ features/payin/
   │   ├─ application/    Store Zustand — única capa con estado
   │   ├─ validation/     Esquemas Zod, desacoplados del formulario
   │   └─ presentation/   Pantallas y componentes
   └─ navigation/         Navegadores y param lists tipados
```

### Dirección de dependencias

```
presentation → application → domain ← infrastructure
```

La capa de dominio no tiene dependencias externas. La infraestructura implementa las interfaces del dominio. La presentación llama al store; nunca toca la infraestructura directamente.

```
┌──────────────────────────────────────────────┐
│              Presentación                     │
│  (Pantallas, Componentes, react-hook-form)    │
└────────────────────┬─────────────────────────┘
                     │ llama
┌────────────────────▼─────────────────────────┐
│              Aplicación                       │
│  (Store Zustand, acciones, loading/error)     │
└───────┬────────────────────────┬─────────────┘
        │ lee tipos              │ llama
┌───────▼──────────┐   ┌─────────▼─────────────┐
│     Dominio       │   │    Infraestructura     │
│  (entidad PayIn,  │   │  (axios, mock,         │
│  IPayInRepository)│   │   PayInRepository)     │
└──────────────────┘   └───────────────────────┘
```

---

## Gestión de estado

[Zustand](https://zustand.pmnd.rs/) — elegido sobre Redux por su mínimo boilerplate e integración directa con TypeScript sin configuración adicional. Todo el estado de la app vive en un único `usePayInStore`.

Decisiones clave:
- **Tres flags de loading independientes** (`isLoadingList`, `isLoadingDetail`, `isCreating`) para que las pantallas no se bloqueen entre sí.
- **Tres campos de error independientes** por la misma razón.
- `createTransaction` retorna la entidad creada para que la pantalla de creación navegue al detalle sin hacer una segunda petición.
- Inserción optimista al crear; la pestaña History reconcilia al volver a tener foco con `useFocusEffect`.

---

## Contrato de API

Todos los campos usan `snake_case`.

### `POST /api/v1/payin`

```json
// Request
{
  "amount": 5000,
  "currency": "USD",
  "description": "Renovación de suscripción",
  "payer_name": "Ana García",
  "payer_email": "ana@example.com",
  "reference_id": "sub-2024-001"
}

// Response 201
{
  "id": "txn_abc123",
  "amount": 5000,
  "currency": "USD",
  "description": "Renovación de suscripción",
  "payer_name": "Ana García",
  "payer_email": "ana@example.com",
  "reference_id": "sub-2024-001",
  "status": "CREATED",
  "created_at": "2024-01-01T00:00:00Z",
  "updated_at": "2024-01-01T00:00:00Z"
}
```

`amount` siempre está en la unidad menor de la moneda (centavos para USD/EUR).

### `GET /api/v1/payin/:id` → `PayIn`

### `GET /api/v1/payin` → `{ data: PayIn[], total, page, per_page }`

### Formato de error

```json
{ "code": "NOT_FOUND", "message": "Transaction txn_x not found." }
```

---

## Manejo de errores

| Capa | Qué ocurre |
|---|---|
| Timeout de red | Interceptor axios convierte a `{ code: 'TIMEOUT', message: '...' }` |
| Sin conectividad | Interceptor convierte a `{ code: 'NETWORK_ERROR', message: '...' }` |
| HTTP 4xx/5xx | Interceptor normaliza `response.data` al formato `ApiError` |
| Mock `NOT_FOUND` | Store captura, asigna `detailError`, la pantalla de detalle muestra botón de reintento |
| Fallo al crear | Store asigna `createError`, la pantalla Create muestra un banner rojo inline |
| Fallo al listar | Store asigna `listError`, la pantalla History muestra banner con enlace de reintento |
| Lista vacía | Componente `EmptyState` con CTA para ir a la pestaña Create |

---

## API Mock

`src/infrastructure/mock/payinMock.ts` implementa `IPayInRepository` con un `Map` en memoria. Incluye tres transacciones semilla para que la pestaña History no aparezca vacía al arrancar.

Simulación de estados tras `create()`:
- 400 ms → `VALIDATED`
- 1 600 ms → `PROCESSED` (90%) o `FAILED` (10%)

Para cambiar al backend real, modificar una línea en `usePayInStore.ts`:

```ts
// de:
const repository: IPayInRepository = payinMock;
// a:
const repository: IPayInRepository = payInRepository;
```

---

## Monedas soportadas

`USD`, `EUR`, `PEN`, `COP`, `BRL`

---

## Estructura del proyecto

```
src/
  core/
    constants/api.ts            URL base + helpers de endpoints
    theme/colors.ts             Tokens de color semánticos
    utils/date.ts               formatDate / formatDateTime / formatCurrency
  domain/
    entities/PayIn.ts           PayIn, CreatePayInRequest, ApiError, etc.
    repositories/IPayInRepository.ts  Contrato del repositorio
  infrastructure/
    api/payinClient.ts          Instancia axios + interceptor de errores
    mock/payinMock.ts           Mock en memoria con simulación de estados
    repositories/PayInRepository.ts  Implementación REST real
  features/payin/
    application/usePayInStore.ts     Store Zustand
    validation/createPayInSchema.ts  Esquema Zod + exports de tipos
    presentation/
      screens/
        CreatePayInScreen.tsx
        PayInDetailScreen.tsx
        PayInHistoryScreen.tsx
      components/
        PayInForm.tsx            Formulario controlado (react-hook-form)
        StatusBadge.tsx          Pill con color según estado
        TransactionCard.tsx      Item presionable del listado
        EmptyState.tsx           Placeholder para estado vacío/error
  navigation/
    types.ts                    Param lists tipados + props de pantalla
    RootNavigator.tsx           Raíz NativeStack
    TabNavigator.tsx            BottomTabs
```

---

## Supuestos

- `amount` se almacena y transmite como entero en la unidad menor de la moneda (centavos). El formulario acepta una cadena decimal (`50.00`) y la transforma a `5000` antes de enviar.
- La autenticación está fuera del alcance; el cliente HTTP no agrega cabeceras de auth.
- La paginación no está implementada en la vista de listado — el mock devuelve todos los registros con `per_page: 50`. Una implementación real agregaría paginación por cursor o página.
- La pantalla de detalle no se auto-actualiza. Los cambios de estado son visibles si el usuario navega hacia atrás y vuelve a entrar (la pestaña History refetch al recuperar foco).
- `reference_id` es una clave de idempotencia provista por el cliente, no generada automáticamente.

---

## Riesgos identificados

| Riesgo | Mitigación |
|---|---|
| Estado desactualizado en la pantalla de detalle | Agregar botón "Actualizar" o polling de corto intervalo (omitido para mantener el alcance mínimo) |
| Listas de transacciones grandes | Agregar paginación + windowing en `FlatList` (actualmente todo en memoria) |
| El campo de moneda es texto libre | Podría reemplazarse por un picker — dejado como texto por simplicidad |
| Sin persistencia offline | Agregar MMKV + Zustand persist middleware cubriría este caso |
| El estado en memoria del mock se resetea al recargar | Aceptable para demo; no es un problema en producción |

---

## Calidad

### Verificación de tipos
```bash
npx tsc --noEmit
```

### Lint
```bash
npm run lint
```

### Formato
Prettier está configurado en `.prettierrc.js`. La mayoría de editores lo aplican al guardar.

### Tests
```bash
npm test
```

Los tests básicos de render están en `__tests__/`. El esquema Zod es testeable de forma independiente (función pura, sin dependencias de RN).

---

## Pipeline CI/CD (conceptual)

```
┌─────────────────────────────────────────────────────┐
│  PR abierto / push a main                           │
│                                                     │
│  1. Instalar deps       npm ci                      │
│  2. Verificar tipos     tsc --noEmit                │
│  3. Lint                npm run lint                │
│  4. Tests unitarios     npm test -- --coverage      │
│  5. Build Android       ./gradlew assembleRelease   │
│  6. Build iOS           xcodebuild (Fastlane)       │
│  7. Subir artefactos    Firebase App Distribution   │
│     (o TestFlight / Internal track)                 │
│                                                     │
│  Solo rama release:                                 │
│  8. Firmar y publicar   Google Play / App Store     │
│     via Fastlane supply / deliver                   │
└─────────────────────────────────────────────────────┘
```

Herramientas: GitHub Actions para orquestación, Fastlane para firma y distribución, Firebase App Distribution para builds de prueba interna.

---

## Stack tecnológico

| Concern | Elección |
|---|---|
| Lenguaje | TypeScript 5.8 |
| Framework | React Native 0.85 |
| Navegación | React Navigation 7 (NativeStack + BottomTabs) |
| Estado | Zustand 5 |
| Formularios | react-hook-form 7 + Zod 3 |
| HTTP | Axios 1 |
| Linting | ESLint (config @react-native) |
| Formato | Prettier |
| Testing | Jest + @react-native/jest-preset |
