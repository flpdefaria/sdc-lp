# Street Dog Crew: landing page

Vue 3, TypeScript e Vite.

Requer Node `^22.18.0` ou `>=24.12.0`.

## Comandos

```sh
npm install      # instala as dependências
npm run dev      # servidor de desenvolvimento
npm run build    # checa os tipos e gera a pasta dist/
npm run preview  # serve o build localmente
npm run lint     # oxlint e ESLint, com correção automática
npm run format   # Prettier
```

## Onde mexer

| O quê                       | Onde                  |
| --------------------------- | --------------------- |
| Textos, links e menu        | `src/content/site.ts` |
| Cores, fontes e espaçamento | `src/assets/main.css` |
| Seções da página            | `src/components/`     |
| Ordem das seções            | `src/App.vue`         |
| Título e metadados (SEO)    | `index.html`          |

Os textos entre colchetes são provisórios e precisam ser trocados antes de publicar.

## Publicação

Cada push na `main` publica o site no GitHub Pages pelo workflow `.github/workflows/deploy.yml`.

Domínio: `streetdogcrewaus.com`, configurado em Settings > Pages, com o DNS no GoDaddy.
