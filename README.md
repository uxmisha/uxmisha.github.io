# Portafolio Misha

Home en Next.js, React, TypeScript y Tailwind CSS, a partir del frame de Figma "MacBook Pro 16' - 1".

## Arrancar

Usa Node 22 (`.nvmrc`).

```bash
npm install
npm run dev
```

## Idiomas

El selector EN/ESP cambia los textos sin cambiar de página. Cada texto está junto a su traducción: `t("English", "Español")` (`src/lib/i18n.ts`).

## Publicar

Cada `git push` a `main` publica la web en https://uxmisha.github.io (`.github/workflows/deploy.yml`).
En el repositorio, **Settings → Pages → Source** debe estar en **GitHub Actions**.

## Formulario de contacto

Los mensajes llegan por Formspree (`contactFormUrl` en `src/lib/site.ts`).

## Pendiente

- `package.json` fija `magic-string` 0.30 (`overrides`) porque la versión 1.x no carga en Node 22.11.
  Puede quitarse al actualizar a Node 22.12 o superior.
