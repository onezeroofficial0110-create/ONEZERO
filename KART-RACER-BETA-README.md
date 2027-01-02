# ONEZERO Kart Racer 0.4.3 Beta — Portal e documentação

Esta atualização apresenta ONEZERO Kart Racer como o jogo em destaque no portal ONEZERO Studio. A publicação atual é dedicada ao ONEZERO Kart Racer. Downloads de jogos anteriores não fazem parte do portal atual.

## Estado da publicação
- O portal e o manual online descrevem a versão 0.4.3 Beta.
- Os pacotes Windows e Android foram recebidos para análise, mas não foram publicados nesta branch.
- Os botões de download ficam desativados até confirmação dos direitos de redistribuição, testes dos instaladores e publicação de Release própria.
- O README do projeto fornecido referencia `mikejhenry/Kart-racer`; a consulta ao repositório não mostrou licença pública declarada. A equipe deve confirmar autorização escrita ou licença aplicável antes de distribuir builds derivados.
- O multiplayer permanece em desenvolvimento porque o endereço do servidor está vazio na configuração analisada.

## Arquivos do portal
- `index.html`: página principal responsiva.
- `onezero-portal.css`: identidade visual azul, branco e preto, com layout responsivo e fallback CSS inline.
- `onezero-portal.js`: menu mobile e validação dos dois assets da Release antes de ativar downloads.
- `onezero-portal-config.js`: canais sociais e identificador da Release esperada.
- `kart-racer-manual.html`: manual online com 48 capítulos.
- `kart-racer-termos.html` e `kart-racer-privacidade.html`: minutas para revisão.
- `kart-racer-downloads.html`: instruções de instalação e conferência SHA-256.
- `kart-racer-suporte.html`: central de suporte, WhatsApp e links oficiais.
- `assets/game/hero.webp`, `kart-blue.webp` e `kart-red.webp`: imagens extraídas dos assets reais do jogo.

## Canais oficiais
- YouTube: https://youtube.com/@onezeroofcial?si=zly-rhYouXdNS4HM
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
5. Depois da validação, criar a Release `v0.4.3-beta` com `pc.onezero.exe` e `onezero.apk`. A configuração já está preparada para procurar essa tag e só habilitar os botões quando encontrar os dois arquivos exatos.
