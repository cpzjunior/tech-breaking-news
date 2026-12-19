| 🇺🇸 [en](README.md) | 🇧🇷 [pt-BR](README.pt-BR.md) |
|---|---|

# tech-breaking-news

Notícias de tecnologia de última hora, com foco em cibersegurança e vazamentos de dados. Resumos de uma linha, as mais recentes primeiro, com link para a fonte original: [cpzjunior.github.io/tech-breaking-news/pt-br](https://cpzjunior.github.io/tech-breaking-news/pt-br/).

Também em inglês: [cpzjunior.github.io/tech-breaking-news](https://cpzjunior.github.io/tech-breaking-news/).

## Como funciona

- As notícias ficam em [`src/data/news.json`](src/data/news.json), usado pelas duas páginas. Assim, as páginas em inglês e em português sempre listam as mesmas notícias.
- A página agrupa as notícias por data, as mais recentes primeiro, e lista cada dia por horário, do mais recente ao mais antigo.
- Os horários são de Brasília (UTC−3): a hora de publicação da fonte, ou a hora em que a notícia foi encontrada quando a fonte não mostra.
- Cada push na `main` roda os testes, gera o site com o [Astro](https://astro.build) e publica no GitHub Pages.

## Como as notícias são atualizadas

Algumas vezes por dia, uma rotina automática do autor, que roda fora deste repositório, busca notícias recentes de tecnologia, ignora links e assuntos já publicados, escreve os resumos nos dois idiomas e faz commit das novas notícias em `src/data/news.json` na `main`. O commit dispara um novo deploy.

Cada notícia tem estes campos:

| Campo | Conteúdo |
|---|---|
| `date` | Data, no formato `AAAA-MM-DD`. |
| `time` | Horário, no formato `HH:MM`, no horário de Brasília. |
| `summary` | Resumo de uma linha em inglês. |
| `summary_pt` | Resumo de uma linha em português do Brasil. |
| `source` | Nome do site que publicou a notícia. |
| `url` | Link para o artigo original, com `https`. |

Novas notícias entram no topo do arquivo: o `npm test` confere se a lista está da mais recente para a mais antiga, se todos os campos estão preenchidos e se nenhum link aparece duas vezes.

## Privacidade que você pode conferir

- A página é HTML e CSS estáticos. Não há servidor, analytics, cookies nem JavaScript.
- Uma [Content Security Policy](src/layouts/Base.astro) só permite estilos e imagens do próprio site e bloqueia scripts de outros lugares e requisições de rede.
- Os links para os artigos originais abrem em uma nova aba com `rel="noopener noreferrer"`, então os sites de notícias não ficam sabendo de qual página você veio.

O GitHub Pages hospeda o site e, como qualquer hospedagem, recebe dados comuns de acesso, como o endereço IP. Os sites de notícias que você abrir têm suas próprias políticas de privacidade.

## Use no seu site

Um fork publica a sua própria cópia em `https://<seu-usuario>.github.io/<repositorio>/`. O endereço é detectado automaticamente.

1. Faça um fork deste repositório. Você pode mudar o nome dele, que faz parte do endereço.
2. Na aba **Actions**, ative os workflows. O GitHub os desativa em forks.
3. Em **Settings → Pages → Source**, escolha **GitHub Actions**.
4. Edite [`src/config.js`](src/config.js) e substitua `public/favicon.svg`.
5. Faça commit na `main`. O site é publicado em alguns minutos. Para publicar de novo sem mudanças, use **Actions → Deploy → Run workflow**.

| Campo em `src/config.js` | O que muda |
|---|---|
| `name` | Nome do site, no título e no cabeçalho da página. |
| `author` | Seu nome, no rodapé e no link para voltar. |
| `home` | Link para voltar no topo da página: um endereço, um por idioma ou `null` para remover. |
| `site`, `base`, `repo` | Deixe `null`, exceto se usar domínio próprio ou outro repositório de código. |

Se `author` ou `home` ainda tiverem os valores originais, o deploy mostra um aviso.

### As notícias em um fork

Um fork recebe a página e as notícias publicadas até o momento do fork, mas não as atualizações automáticas, que rodam fora deste repositório. Para manter a sua página em dia, adicione notícias no topo de `src/data/news.json`, à mão ou com um script seu, seguindo os campos de [Como as notícias são atualizadas](#como-as-notícias-são-atualizadas), e faça commit na `main`. O **Sync fork** do GitHub também traz as notícias adicionadas aqui depois do seu fork.

### Mudanças opcionais

- **Domínio próprio:** preencha `site`, como `https://news.example.com`, e configure o domínio em **Settings → Pages**.
- **Só inglês:** remova `pt-BR` de `LANGS` em [`src/i18n.js`](src/i18n.js) e `summary_pt` de `FIELDS` em [`tests/news.test.js`](tests/news.test.js). Assim, as notícias só precisam do resumo em inglês.
- **Atualizações:** use **Sync fork** no GitHub para receber correções.

### Crédito

O rodapé de um fork leva ao seu código e a este projeto. A Licença MIT exige manter o arquivo [`LICENSE`](LICENSE), com o aviso de copyright. Manter o link no rodapé é opcional, mas bem-vindo.

## Executar localmente

Requer Node.js 22 ou superior.

```bash
npm install
npm run dev      # http://localhost:4321/tech-breaking-news/
npm test
npm run build    # saída em dist/
```

## Estrutura

| Caminho | Descrição |
|---|---|
| `src/config.js` | Nome, autoria, links e endereço. |
| `src/data/news.json` | As notícias, com os resumos nos dois idiomas. |
| `src/i18n.js` | Idiomas, rotas e todos os textos da interface. |
| `src/layouts/Base.astro` | HTML base, metadados, barra de idiomas, política de segurança e estilos globais. |
| `src/pages/[...path].astro` | A página de notícias, gerada uma vez para cada idioma. |
| `tests/` | Testes do arquivo de notícias e da configuração. |

## Contribuir

Sugestões e correções são bem-vindas, principalmente correções de um resumo ou de uma tradução. Veja o [guia de contribuição](CONTRIBUTING.pt-BR.md).

## Licença

[MIT](LICENSE)
