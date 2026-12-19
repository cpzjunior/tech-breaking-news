| 🇺🇸 [en](README.md) | 🇧🇷 [pt-BR](README.pt-BR.md) |
|---|---|

# tech-breaking-news
Notícias de tecnologia de última hora, com foco em cibersegurança e vazamentos de dados. Resumos de uma linha, as mais recentes primeiro, com link para a fonte original.

**Páginas no ar:**
- English: https://cpzjunior.github.io/tech-breaking-news/
- Português (Brasil): https://cpzjunior.github.io/tech-breaking-news/pt-br/

## Como funciona

- As notícias ficam em `src/data/news.json`, usado pelas duas páginas. Cada item tem `date` (AAAA-MM-DD), `time` (HH:MM, horário de Brasília: a hora de publicação da fonte, ou a hora em que a notícia foi encontrada quando a fonte não mostra), `summary` (uma linha em inglês), `summary_pt` (uma linha em português), `source` e `url` (o artigo original).
- A página agrupa as notícias por data, as mais recentes primeiro, e lista cada dia por horário, do mais recente ao mais antigo.
- Os textos da interface em cada idioma ficam em `src/i18n.js`.
- `npm test` valida o JSON: campos obrigatórios, links https, sem links duplicados, mais recentes primeiro.
- Cada push na `main` roda os testes, gera o site com Astro e publica no GitHub Pages.

## Rodar localmente

```sh
npm ci
npm test
npm run dev
```
