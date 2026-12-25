| 🇺🇸 [en](CONTRIBUTING.md) | 🇧🇷 [pt-BR](CONTRIBUTING.pt-BR.md) |
|---|---|

# Contribuindo

Obrigado pelo interesse em contribuir com o Tech Breaking News!

Correções de notícias, sugestões de fontes e de regiões e correções no site são bem-vindas.

## Como contribuir

1. Faça um fork do repositório.
2. Crie uma branch para a sua contribuição.
3. Faça as alterações.
4. Envie um Pull Request para a branch `main`.
5. Aguarde a revisão.

Para mudanças maiores no site, abra uma Issue antes de começar.

## Diretrizes

- **Sugerir uma fonte:** abra uma Issue com o link do feed RSS e a região e a categoria em que ela se encaixa. As fontes de cada categoria ficam no [`src/regions.js`](src/regions.js).
- **Sugerir uma região:** abra uma Issue com as fontes que você tem em mente. [Adicionar uma região](README.pt-BR.md#adicionar-uma-região) mostra os passos.
- **Corrigir uma notícia:** abra uma Issue ou um Pull Request que altere a notícia no arquivo da região, em [`src/data/news/`](src/data/news/), e explique o que estava errado, com o link que mostra isso.
- Cada notícia tem uma linha em `summary`, no idioma da fonte. O workflow usa a manchete do feed da fonte, sem tradução.
- Mantenha a lista da mais recente para a mais antiga, no horário de Brasília, e não adicione um link ou um assunto que já esteja lá.
- Atualize a documentação nos dois idiomas, `README.md` e `README.pt-BR.md`, `CONTRIBUTING.md` e `CONTRIBUTING.pt-BR.md`. Se você não fala algum deles, avise no Pull Request.
- A página não carrega nada de outros sites, e o único JavaScript é o filtro de categorias em `public/filter.js`, sem o qual a página funciona. Não afrouxe a Content Security Policy.
- Evite novas dependências. Se uma for essencial, explique o motivo antes, em uma Issue.

Execute os testes e o build antes de enviar:

```bash
npm test
npm run build
```

## Pull Requests

Todo Pull Request deve incluir:

- Um título claro e descritivo.
- Uma descrição do objetivo e das alterações.
- Os testes realizados, quando aplicável.

Nunca inclua tokens, chaves ou dados pessoais reais em Issues, testes ou capturas de tela.

## Problemas de segurança

Não abra uma Issue pública para uma vulnerabilidade. Relate em particular, na aba **Security** do repositório, em **Report a vulnerability**.

Informe a página afetada, os passos para reproduzir e o que um invasor poderia fazer. Use dados fictícios.

## Licenciamento

Ao contribuir, você concorda que sua contribuição será distribuída sob a [Licença MIT](LICENSE).

Certifique-se de ter os direitos necessários sobre o conteúdo enviado.

## Código de conduta

Mantenha uma atitude respeitosa, colaborativa e construtiva. Todas as pessoas são bem-vindas, independentemente da experiência técnica.
