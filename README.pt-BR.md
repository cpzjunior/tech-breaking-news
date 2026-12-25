| 🇺🇸 [en](README.md) | 🇧🇷 [pt-BR](README.pt-BR.md) |
|---|---|

# tech-breaking-news

Notícias de tecnologia de última hora, em categorias: segurança, IA, inovação, cripto e fintech, separadas por região. Resumos de uma linha, as mais recentes primeiro, com link para a fonte original.

- **Brasil**, em português, de veículos brasileiros: [cpzjunior.github.io/tech-breaking-news/pt-br](https://cpzjunior.github.io/tech-breaking-news/pt-br/).
- **World**, em inglês, de veículos internacionais: [cpzjunior.github.io/tech-breaking-news](https://cpzjunior.github.io/tech-breaking-news/).

Cada região tem as suas fontes e as suas notícias. Nada é traduzido: as manchetes vêm no idioma em que as fontes publicam. Os botões no topo da página alternam entre as regiões, e os botões acima da lista filtram por categoria.

## Como funciona

- As regiões, com as suas categorias e fontes, ficam em [`src/regions.js`](src/regions.js).
- As notícias de cada região ficam em `src/data/news/<regiao>.json`, como [`br.json`](src/data/news/br.json) e [`world.json`](src/data/news/world.json).
- Cada página agrupa as notícias por data, as mais recentes primeiro, e lista cada dia por horário, do mais recente ao mais antigo.
- Os horários são de Brasília (UTC−3): a hora em que a fonte publicou a notícia.
- Cada push na `main` roda os testes, gera o site com o [Astro](https://astro.build) e publica no GitHub Pages.

## Como as notícias são atualizadas

A cada 4 horas, o workflow [Update news](.github/workflows/update-news.yml) roda o [`scripts/fetch-news.js`](scripts/fetch-news.js). Para cada região, o script lê os feeds RSS das fontes de cada categoria e adiciona ao arquivo da região as notícias publicadas nas últimas 24 horas cujo link ainda não está na lista, com a categoria do feed. Assim uma fonte que publica menos não perde uma notícia porque outra fonte publicou depois. Para olhar mais para trás uma vez, rode o workflow à mão com um número maior de horas, como 48. Ele ignora links já listados, conteúdo patrocinado, eventos e webinars, e notícias com data no futuro. Um feed que falhar é ignorado e os outros seguem.

| Categoria | Brasil | World |
|---|---|---|
| Segurança (Cybersecurity) | Tecnoblog, Olhar Digital, Canaltech | The Hacker News, SecurityWeek, The Record, Dark Reading |
| IA (AI) | Tecnoblog, Olhar Digital, Canaltech | TechCrunch, MIT Technology Review, The Verge, Ars Technica |
| Inovação (Innovation) | MIT Technology Review Brasil, Startups.com.br, Convergência Digital | MIT Technology Review, IEEE Spectrum, TechCrunch Startups, Engadget |
| Cripto (Crypto) | Cointelegraph Brasil, Livecoins | Cointelegraph, Decrypt, The Block, Bitcoin Magazine |
| Fintech | Finsiders Brasil | TechCrunch, Payments Dive, PYMNTS |

A categoria de uma notícia é a categoria do feed de onde ela veio: não há classificação automática. Quando o mesmo link vem de dois feeds, ele fica na primeira categoria da lista. As notícias listadas antes das categorias têm a categoria da fonte quando ela é clara, e senão nenhuma: aparecem só em Todas.

Uma fonte pode listar `sections`: aí só entram os links cujo caminho tem um desses trechos, como `seguranca` em `https://olhardigital.com.br/2026/12/25/seguranca/...`. Assim um site geral é dividido por seção: o Olhar Digital e o Canaltech dão notícias de segurança e de IA com um download cada. Uma fonte também pode ter `max`, o máximo de notícias novas por rodada, para feeds que publicam muito.

Se um arquivo mudou, o workflow roda os testes, faz commit na `main` e dispara o workflow Deploy. Para rodar agora, use **Actions → Update news → Run workflow**.

Cada notícia tem estes campos:

| Campo | Conteúdo |
|---|---|
| `date` | Data, no formato `AAAA-MM-DD`. |
| `time` | Horário, no formato `HH:MM`, no horário de Brasília. |
| `summary` | Uma linha: a manchete do feed da fonte, no idioma da fonte. |
| `source` | Nome do site que publicou a notícia. |
| `url` | Link para o artigo original, com `https`. |
| `category` | `id` da categoria do feed, como `ai`. Opcional: sem ele, a notícia aparece só em Todas. |

Novas notícias entram no topo do arquivo: o `npm test` confere, em cada região, se a lista está da mais recente para a mais antiga, se todos os campos estão preenchidos, se as categorias são as da região e se nenhum link aparece duas vezes.

## Adicionar uma região

1. Adicione uma entrada em `REGIONS` no [`src/regions.js`](src/regions.js): `id`, o texto do botão em `label`, `lang`, o caminho da página em `path`, `name`, `intro` e `categories`, cada uma com `id`, o texto do botão em `label` e as suas `sources`.
2. Crie `src/data/news/<id>.json` com `[]`.
3. Se o idioma da região for novo, adicione os textos dele em `T` no [`src/i18n.js`](src/i18n.js) e, se `home` no [`src/config.js`](src/config.js) tiver um link por idioma, um link para ele.
4. Rode `npm test`. Os testes dizem o que falta.

A próxima rodada do Update news preenche a página nova.

## Privacidade que você pode conferir

- As páginas são HTML e CSS estáticos. Não há servidor, analytics nem cookies. O único JavaScript é o [`public/filter.js`](public/filter.js), poucas linhas que filtram a lista por categoria; sem ele, a página mostra tudo.
- Uma [Content Security Policy](src/layouts/Base.astro) só permite scripts, estilos e imagens do próprio site e bloqueia tudo de outros sites e requisições de rede.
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
| `name` | Nome do site, no título e no cabeçalho da página. As regiões em `src/regions.js` usam esse nome, como em `Tech Breaking News Brasil`. |
| `author` | Seu nome, no rodapé e no link para voltar. |
| `home` | Link para voltar no topo da página: um endereço, um por idioma ou `null` para remover. |
| `site`, `base`, `repo` | Deixe `null`, exceto se usar domínio próprio ou outro repositório de código. |

Se `author` ou `home` ainda tiverem os valores originais, o deploy mostra um aviso.

### As notícias em um fork

Um fork recebe as notícias listadas até o momento do fork e o workflow Update news, que roda assim que os workflows forem ativados na aba **Actions**. Para escolher outras fontes ou regiões, edite o [`src/regions.js`](src/regions.js). Com uma região só, os botões do topo somem. Você também pode adicionar notícias à mão no topo do arquivo de uma região, seguindo os campos de [Como as notícias são atualizadas](#como-as-notícias-são-atualizadas).

### Mudanças opcionais

- **Domínio próprio:** preencha `site`, como `https://news.example.com`, e configure o domínio em **Settings → Pages**.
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
| `src/regions.js` | As regiões, com página, idioma, categorias e fontes. |
| `src/data/news/` | As notícias, um arquivo por região. |
| `src/i18n.js` | Rotas e os textos da interface de cada idioma. |
| `src/layouts/Base.astro` | HTML base, metadados, botões de região, política de segurança e estilos globais. |
| `src/pages/[...path].astro` | A página de notícias, gerada uma vez para cada região, com os botões de categoria. |
| `public/filter.js` | Filtra a lista por categoria, pelo endereço, como `#ai`. |
| `scripts/fetch-news.js` | Lê os feeds e adiciona as notícias novas ao arquivo de cada região. |
| `.github/workflows/` | Deploy e o agendamento do Update news. |
| `tests/` | Testes dos arquivos de notícias, das regiões, do script de feeds e da configuração. |

## Contribuir

Sugestões e correções são bem-vindas, principalmente correções de uma notícia e novas fontes. Veja o [guia de contribuição](CONTRIBUTING.pt-BR.md).

## Licença

[MIT](LICENSE)
