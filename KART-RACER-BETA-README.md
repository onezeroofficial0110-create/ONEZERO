# ONEZERO Kart Racer 0.4.3 Beta — Portal e documentação

Esta atualização apresenta ONEZERO Kart Racer como o jogo em destaque no portal ONEZERO Studio. O projeto anterior RacingLegacy continua no histórico do repositório e não deve ser confundido com esta Beta.

## Estado da publicação
- O portal e o manual online descrevem a versão 0.4.3 Beta.
- Os pacotes Windows e Android foram recebidos para análise, mas não foram publicados nesta branch.
- Os botões de download ficam desativados até confirmação dos direitos de redistribuição, testes dos instaladores e publicação de Release própria.
- O README do projeto fornecido referencia `mikejhenry/Kart-racer`; a consulta ao repositório não mostrou licença pública declarada. A equipe deve confirmar autorização escrita ou licença aplicável antes de distribuir builds derivados.
- O multiplayer permanece em desenvolvimento porque o endereço do servidor está vazio na configuração analisada.

## Arquivos do portal
- `index.html`: página principal responsiva.
- `onezero-portal.css`: identidade visual preta, grafite, branca e azul.
- `onezero-portal.js`: menu, avaliação local e validação da Release antes de ativar downloads.
- `onezero-portal-config.js`: canais sociais e identificador da Release esperada.
- `kart-racer-manual.html`: manual online com 48 capítulos.
- `kart-racer-termos.html` e `kart-racer-privacidade.html`: minutas para revisão.

## Canais oficiais
- YouTube: https://youtube.com/@onezeroestudio
- Instagram: https://www.instagram.com/onezero.0110/
- WhatsApp: https://whatsapp.com/channel/0029Vb92mQNBPzjgUN1Zkb1f
- Discord: o código contém um link interno para canal, não um convite público.

## Créditos da ONEZERO
- Thayuan Vitor — fundador e administração.
- Otto Monteiro — CEO.
- Ryan — direção geral e roteiro.
- Guilherme — estrutura, modelagem e programação.

## Próximos passos de distribuição
1. Confirmar autorização/licença da base técnica e recursos de terceiros.
2. Revisar os termos e a política de privacidade.
3. Testar a build Windows e o APK em dispositivos reais.
4. Criar a Release `v0.4.3-beta` com os dois anexos oficiais.
5. Só então mudar `downloadsReady` para `true` em `onezero-portal-config.js`.
