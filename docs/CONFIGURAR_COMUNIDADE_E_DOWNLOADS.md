# Ativar downloads contabilizados e comentários

## 1. Downloads contabilizados

Os downloads do jogo antigo foram desativados. Não reutilize `RacingLegacy.apk` nem publique instaladores antigos. Configure uma nova Release somente quando os arquivos atuais do ONEZERO Kart Racer estiverem aprovados e testados.

Para a contagem pública:
1. Confirme o repositório em `js/site-config.js`.
2. Crie uma GitHub Release.
3. Anexe o arquivo com o nome exato `RacingLegacy.apk`.
4. Publique a Release.

O site consulta o endpoint público de Releases e lê `download_count` do ativo. Esse número é a quantidade de downloads do arquivo, não uma contagem de pessoas únicas. Quando a Release estiver disponível, o botão passa a usar o endereço oficial do ativo.

## 2. Comentários públicos com Giscus

O site usa Giscus, que armazena discussões no GitHub Discussions. Para ativar:
1. Use um repositório público.
2. Ative **Settings → General → Features → Discussions**.
3. Instale o app Giscus no repositório.
4. Acesse https://giscus.app/pt e selecione o repositório e uma categoria.
5. Copie `data-repo`, `data-repo-id`, `data-category` e `data-category-id`.
6. Preencha os quatro campos em `js/site-config.js` e altere `enabled` para `true`.

Os visitantes precisam autorizar o Giscus/GitHub para comentar e reagir. A moderação acontece no GitHub Discussions.

## 3. Avaliação

A avaliação de estrelas atualmente é local e fica no navegador do visitante. Ela não é enviada para um servidor, não gera média pública e não deve ser anunciada como votação global. Para votação pública agregada, será necessário configurar um backend ou integrar um serviço de votação com proteção contra abuso.
