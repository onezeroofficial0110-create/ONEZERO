# ONEZERO Kart Racer 0.4.3 Beta — ficha técnica verificada

> Documento elaborado por inspeção do projeto-fonte e dos dois pacotes enviados em 26/12/2026. Não substitui teste de execução em Windows e Android.

## Identificação
- **Título:** ONEZERO Kart Racer
- **Versão:** 0.4.3 Beta
- **Engine:** Godot 4.5, GDScript
- **Renderização:** Godot Compatibility / GL Compatibility
- **Projeto-fonte:** `ONEZERO_Kart_Racer_0.4.3_beta_ajustes.zip`
- **Distribuição recebida:** Windows `pc.onezero.exe`; Android `onezero.apk`

## Descrição oficial
ONEZERO Kart Racer é um jogo de corrida arcade de karts. Escolha entre três estilos de veículo, personalize a cor, domine três circuitos com terrenos e desafios diferentes, derrape para carregar mini-turbos e use itens para disputar posições. A versão Beta reúne Grand Prix contra bots, Time Trial com fantasmas, garagem, loja, progressão local, controles para teclado/gamepad/toque e infraestrutura de multiplayer cujo servidor ainda precisa ser configurado.

## Conteúdo confirmado no código
### Modos
- **Grand Prix:** três voltas contra até cinco bots; dificuldades Easy, Normal e Hard.
- **Time Trial:** corrida solo de três voltas, sem itens, com fantasma pessoal, recorde remoto quando disponível ou sem fantasma.
- **Online:** partidas rápidas e salas privadas com código de cinco letras, reconexão e bots opcionais. Depende de Worker Cloudflare publicado.

### Pistas
| Pista | Características |
|---|---|
| Green Loop | Circuito plano e rápido, atalho interno pela grama e áreas de impulso. |
| Dune Valley | Dunas onduladas, curva fechada em depressão e salto. |
| Frost Peak | Subida em zigue-zague até cerca de 16 m, salto e três pads de impulso. |

### Veículos e personalização
- Estilos: Classic, Speedster e Buggy.
- Dez cores no catálogo.
- Garagem com cinco categorias de melhoria: Motor, Suspensão, Aerofólio, Pulo e Estabilidade.
- Cada categoria tem limite de 50 níveis e custo progressivo.

### Itens
| Item | Preço em moedas | Função |
|---|---:|---|
| Nitro | 35 | Impulso temporário de velocidade. |
| Escudo | 45 | Bloqueia um impacto; duração declarada de 8 s. |
| Mísseis | 55 | Pacote de três disparos contra rivais. |
| Óleo | 30 | Deixa obstáculo atrás do kart. |
| Tempestade | 65 | Atinge o líder da corrida. |

Os itens comprados ficam no inventário e só são descontados quando ativados. O Time Trial não utiliza itens.

### Controles
- **Teclado:** W/↑ acelera; S/↓ freia ou reverte; A/D ou setas esterçam; Espaço/Shift derrapa; E/Ctrl usa item; R reposiciona; Esc/P pausa.
- **Gamepad:** A/RT acelera; B/LT freia; analógico esquerdo/D-pad direciona; RB derrapa; X/LB usa item; Y reposiciona; Start pausa.
- **Toque:** setas, GÁS manual, FREIO, DERRAPAR e ITEM. A aceleração automática foi removida.
- **Inclinação:** opção de direção pelo sensor, com faixa e inversão ajustáveis.

### Câmeras
Cinco opções: cockpit/primeira pessoa, próxima, terceira pessoa padrão, distante e Filmagem (HUD superior reduzido).

### Configurações identificadas
- Qualidade gráfica: baixa, equilibrada e alta.
- Limite de FPS: 30 a 120.
- Escala da interface e da fonte.
- Suavização de movimento.
- Volumes separados de música e efeitos.
- Vibração, número de bots (1–5), inclinação e câmera.

### Progressão e contas
- Moedas e XP salvos localmente.
- Códigos promocionais: 200 registros no arquivo de dados; uma utilização por conta local, com início e expiração definidos.
- Contas locais: até três por instalação; UID, senha, cofre local, exportação/importação de backup `.ozbackup`.
- O suporte interno reconhece comandos de ajuda, status, histórico, transferência, recebimento, recuperação, reparo, conta, perfil e configurações.

## Requisitos e compatibilidade — o que é possível afirmar
### Windows
O executável é **PE32+ x86-64**. O projeto usa o renderizador Compatibility do Godot. O repositório não especifica versão mínima do Windows, RAM mínima ou GPU mínima. Esses requisitos devem ser definidos após teste em máquinas reais.

### Android
O APK inclui bibliotecas nativas **armeabi-v7a (ARMv7)** e **arm64-v8a (ARM64)**. A versão mínima do Android e a memória mínima não estão especificadas no material analisado.

## Estado de serviços online
O projeto inclui Worker Cloudflare, salas, matchmaker, placar, fantasmas e sinalização WebRTC. Entretanto, `scripts/server_config.gd` declara `URL := ""`. Portanto, o serviço não está conectado nesta cópia e multiplayer público, placar global, resgate global de códigos e voz não devem ser anunciados como ativos até implantação e teste.

## Segurança e limitações
- O ZIP do projeto e o ZIP de instaladores passaram no teste de integridade ZIP.
- O APK passou pela verificação JAR do `jarsigner`; o certificado mostrado é autoassinado do Godot. Isso não substitui validação completa de assinatura Android v2/v3 com `apksigner`.
- O executável Windows foi identificado como PE32+ x86-64, mas não foi executado neste ambiente.
- O projeto de contas documenta PBKDF2-HMAC-SHA256 com 100.000 iterações, AES-256-CBC e HMAC-SHA256. O próprio README de teste alerta que 100.000 iterações ficam abaixo da recomendação OWASP citada no projeto. Trate como sistema beta, não como autenticação online robusta.
- O uso único de códigos é local ao perfil; sem endpoint de servidor, não existe limite global entre aparelhos.
- Não foi possível executar o projeto Godot nem instalar os builds em aparelhos reais nesta auditoria.

## Créditos e canais
Créditos da versão: **Ryan, Guilherme e Otto**.
- YouTube: https://youtube.com/@onezeroestudio
- Instagram: https://www.instagram.com/onezero.0110/
- WhatsApp: https://whatsapp.com/channel/0029Vb92mQNBPzjgUN1Zkb1f
- Repositório: https://github.com/onezeroofficial0110-create/ONEZERO

## Integridade dos arquivos recebidos
| Arquivo | Tamanho em bytes | SHA-256 |
|---|---:|---|
| `pc.onezero.exe` | 103202304 | `9c760e65da545a8e61efd9d0375094249c94bb65242ac1ac40f609de276150e4` |
| `onezero.apk` | 73911985 | `c8044543e90ae3ebd0fe22375053d4a736608d794cb288b0d4b4543b1b49d5a4` |
| `ONEZERO_Kart_Racer_0.4.3_beta_ajustes.zip` | 9126720 | `161d71b6022c88209850865a6dc0d2b385bd04249f94d3592bd4034cb73aef98` |

**Distribuição:** antes de ativar downloads públicos, publique os binários numa Release oficial, valide a assinatura Android, teste os instaladores em máquinas reais e confirme os hashes após o upload.
