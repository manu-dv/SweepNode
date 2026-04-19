# 🧹 SweepNode CLI

**SweepNode** es una herramienta de línea de comandos para analizar y liberar espacio borrando artefactos de desarrollo en proyectos Node.

## 🔎 Qué hace

- Escanea recursivamente carpetas en una ruta dada
- Detecta proyectos Node válidos que contienen `package.json` y `node_modules`
- Opcionalmente filtra proyectos por inactividad usando la fecha de última modificación
- Muestra el tamaño estimado de los directorios de artefactos en una tabla
- Permite seleccionar proyectos para limpiar y elimina carpetas como `node_modules`, `dist`, `.cache`, `build` y `coverage`

---

## 🚀 Requisitos

- Node.js 20 o superior
- TypeScript (`npm install` lo instalará como dependencia de desarrollo)

---

## 🧰 Scripts disponibles

```bash
npm run dev    # Ejecuta el proyecto en modo desarrollo con tsx
npm run build  # Compila TypeScript a dist
npm run start  # Ejecuta la versión compilada en dist
```

---

## 💡 Uso

### Ejecutar el CLI

```bash
npm run build
npm start -- --scan <ruta> [--days <numero>]
```

### Opciones

- `-s`, `--scan`  : ruta del directorio a escanear (obligatorio)
- `-d`, `--days`  : mínimo de días de inactividad para incluir un proyecto (opcional)

### Ejemplos

```bash
npm start -- --scan ./mis-proyectos
```

```bash
npm start -- --scan ./mis-proyectos --days 30
```

Si no se pasan argumentos, el programa muestra un mensaje de ayuda y no continúa.

---

## 🧠 Cómo funciona

### Escaneo

`src/commands/scan.command.ts` recorre la ruta indicada y busca carpetas que contienen:

- `node_modules`
- `package.json`

Si se suministra `--days`, calcula la edad del proyecto usando la fecha de modificación de uno de estos archivos:

- `package-lock.json`
- `node_modules`
- `package.json`

Si no encuentra ninguno de ellos, usa la fecha de modificación de la carpeta del proyecto.

### Cálculo de tamaño

`src/utils/calc-dir-size.util.ts` calcula el tamaño de los directorios permitidos dentro del proyecto:

- `node_modules`
- `dist`
- `.cache`
- `build`
- `coverage`

Los resultados se formatean en megabytes y se muestran en una tabla usando `cli-table3`.

### Limpieza

`src/commands/clean.command.ts` elimina recursivamente las carpetas permitidas dentro de los proyectos seleccionados.

---

## 📁 Estructura del proyecto

- `src/bin/index.ts`             : punto de entrada principal de la CLI
- `src/commands/scan.command.ts`  : lógica de escaneo de proyectos
- `src/commands/clean.command.ts` : lógica de eliminación de artefactos
- `src/plugins`                  : adaptadores de librerías externas (`yargs`, `ora`, `cli-table3`)
- `src/utils`                    : utilidades de cálculo, formateo y orquestación

---

## 🧩 Dependencias clave

- `@inquirer/prompts`
- `cli-table3`
- `ora`
- `yargs`

---