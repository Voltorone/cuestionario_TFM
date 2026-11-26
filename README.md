# Cuestionario de Investigación Académica Multilingüe (TFM)

Aplicación web accesible (DUA / WCAG), multilingüe y preparada para dispositivos compartidos (tablets de aula o móviles familiares), diseñada para recoger respuestas de **alumnado** y **familias** en un centro educativo con coste **0 €** (Next.js + Firebase Firestore + Vercel).

---

## Características principales

- **7 idiomas iniciales:** Español (`es`), Valencià (`ca`), Árabe (`ar` con soporte **RTL** automático `dir="rtl"`), Rumano (`ro`), Chino simplificado (`zh`), Inglés (`en`) y Francés (`fr`).
- **Pantalla de bienvenida universal sin texto:** Ilustración amigable e iconos claros con los nombres nativos de cada idioma.
- **Lógica condicional por perfil:**
  - *Alumno/a:* solicita edad y curso.
  - *Familiar:* solicita relación con el estudiante y curso del estudiante.
- **Control antiduplicados multiusuario:** Calcula un hash **SHA-256 normalizado** (`nombre + perfil + curso/relación`) sin almacenar el nombre real en la colección de respuestas (cumplimiento RGPD / LOPDGDD) y permite que distintas personas respondan desde el mismo dispositivo.
- **Modelo de datos plano para análisis estadístico:** Pensado para Excel, Google Sheets, SPSS o R (`q01`–`q15` con códigos estandarizados independientes del idioma).
- **Panel de administración (`/admin`):** Protegido por contraseña (`ADMIN_PASSWORD`), con resumen estadístico, descarga directa de **CSV en UTF-8 con BOM** y generador de **QR en PNG (1024px) y SVG**.

---

## 1. Instalación en local

1. Clona el repositorio e instala las dependencias:
   ```bash
   npm install
   ```
2. Crea tu archivo `.env.local` a partir de `.env.example`:
   ```bash
   cp .env.example .env.local
   ```
3. Rellena las variables de Firebase y `ADMIN_PASSWORD` (ver sección siguiente).
4. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```
   - Cuestionario público: `http://localhost:3000`
   - Panel de administración: `http://localhost:3000/admin`

---

## 2. Configurar Firebase Firestore (Capa gratuita Spark)

1. Entra en [Firebase Console](https://console.firebase.google.com/) y crea un nuevo proyecto (puedes desactivar Google Analytics si no lo necesitas).
2. En el menú izquierdo, ve a **Compilación → Firestore Database** y haz clic en **Crear base de datos**:
   - Elige la ubicación más cercana (ej. `europe-southwest1` Madrid o `europe-west1`).
   - Selecciona **Modo de producción**.
3. Configura las **Reglas de seguridad**:
   - En la pestaña **Reglas** de Firestore, copia el contenido del archivo [`firestore.rules`](./firestore.rules) incluido en este proyecto y pulsa **Publicar**.
   - Estas reglas bloquean el acceso directo desde el navegador (`allow read, write: if false;`), ya que todas las operaciones pasan de forma segura por las API Routes de Next.js mediante Firebase Admin SDK.
4. Obtén las credenciales de **Firebase Admin SDK** (para las API Routes):
   - Haz clic en el icono de engranaje (**Configuración del proyecto**) → pestaña **Cuentas de servicio**.
   - Pulsa **Generar nueva clave privada** y descarga el archivo JSON.
   - Abre ese JSON y copia los valores a tu `.env.local` (y luego a Vercel):
     - `FIREBASE_PROJECT_ID` ← campo `"project_id"`
     - `FIREBASE_CLIENT_EMAIL` ← campo `"client_email"`
     - `FIREBASE_PRIVATE_KEY` ← campo `"private_key"` (manteniendo las comillas dobles y los `\n`)
5. *(Opcional)* Si también deseas rellenar las variables `NEXT_PUBLIC_FIREBASE_*`, ve a **Configuración del proyecto → General → Tus apps → Web (`</>`)**, registra una app y copia los valores de configuración.

---

## 3. Desplegar en Vercel (Coste 0 €)

1. Sube este repositorio a tu cuenta de GitHub.
2. Entra en [Vercel](https://vercel.com/), pulsa **Add New… → Project** e importa el repositorio.
3. En la sección **Environment Variables**, añade todas las variables definidas en `.env.example`:
   - `FIREBASE_PROJECT_ID`
   - `FIREBASE_CLIENT_EMAIL`
   - `FIREBASE_PRIVATE_KEY`
   - `ADMIN_PASSWORD` (elige una contraseña segura para `/admin`)
   - *(Opcional)* Las variables `NEXT_PUBLIC_FIREBASE_*`
4. Pulsa **Deploy**. En menos de 2 minutos tendrás tu URL pública HTTPS lista para generar el código QR desde `/admin`.

---

## 4. Cómo sustituir las 15 preguntas de prueba por las definitivas

Toda la configuración del cuestionario está desacoplada de la interfaz en:
- [`src/data/questions.ts`](./src/data/questions.ts): contiene el array `SURVEY_QUESTIONS` con las preguntas `q01` a `q15`.
- [`src/i18n/locales/*.json`](./src/i18n/locales): contiene los textos generales de la interfaz, cursos, perfiles y consentimiento en los 7 idiomas.

### Pasos para editar preguntas:
1. Abre [`src/data/questions.ts`](./src/data/questions.ts).
2. Edita cada objeto del array `SURVEY_QUESTIONS` manteniendo el `id` (`q01`..`q15`) y eligiendo el `type`:
   - `'likert'` (escala 1 a 5)
   - `'single_choice'` (opción única; define `options: [{ code: 'mi_codigo' }]`)
   - `'multiple_choice'` (selección múltiple; define `options: [{ code: 'mi_codigo' }]`)
   - `'slider'` (deslizante numérico; define `min`, `max`, `step`)
   - `'short_text'` (respuesta abierta corta)
   - `'long_text'` (respuesta abierta larga)
3. Traduce `text`, `helper` (opcional) y `options` a los 7 idiomas (`es`, `ca`, `ar`, `ro`, `zh`, `en`, `fr`).
4. **Importante:** Si añades o cambias el número total de preguntas (por ejemplo, de 15 a 20), recuerda actualizar también el mapeo de columnas en:
   - [`src/app/api/survey/submit/route.ts`](./src/app/api/survey/submit/route.ts)
   - [`src/types/survey.ts`](./src/types/survey.ts)

---

## Estructura del modelo de datos en Firestore (`responses`)

Cada documento guardado en la colección `responses` es plano y contiene:

| Campo | Descripción |
| --- | --- |
| `responseId` | UUID único de la respuesta |
| `participantHash` | Hash SHA-256 normalizado para evitar duplicados |
| `createdAt` | Marca temporal ISO 8601 |
| `durationSeconds` | Duración total en segundos |
| `selectedLanguage` | Idioma elegido (`es`, `ca`, `ar`, `ro`, `zh`, `en`, `fr`) |
| `role` | `student` o `family` |
| `age` | Edad (solo alumnos/as, `null` en familias) |
| `course` | Código estandarizado del curso |
| `familyRelation` | Relación familiar (solo familias, `null` en alumnos/as) |
| `consentAccepted` | `true` |
| `consentTimestamp` | Marca temporal ISO 8601 del consentimiento |
| `q01` – `q15` | Valores numéricos o códigos estandarizados listos para SPSS / R / Excel |
