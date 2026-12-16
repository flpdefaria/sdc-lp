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

| O quê                       | Onde                             |
| --------------------------- | -------------------------------- |
| Textos, links e menu        | `src/content/site.ts`            |
| Cores, fontes e espaçamento | `src/assets/main.css`            |
| Efeitos e animações         | `src/assets/effects.css`         |
| Abertura animada            | `src/components/IntroSplash.vue` |
| Seções da página            | `src/components/`                |
| Ordem das seções            | `src/App.vue`                    |
| Título e metadados (SEO)    | `index.html`                     |

As imagens ficam em `src/assets/images/` e vêm do Figma, convertidas para WebP.

## Pendências antes de publicar

Tudo em `src/content/site.ts`:

- `storeUrl`: endereço da loja. Por enquanto os botões de compra levam ao cadastro de e-mail.
- `join.action`: serviço que recebe os e-mails. Vazio, o formulário avisa que o cadastro não abriu.
- `footerColumns`: links de ajuda e redes sociais, ainda sem `href`.

## Publicação

Cada push na `main` publica o site no GitHub Pages pelo workflow `.github/workflows/deploy.yml`.

Domínio: `streetdogcrewaus.com`, configurado em Settings > Pages, com o DNS no GoDaddy.
