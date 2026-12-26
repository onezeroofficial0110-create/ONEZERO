# ONEZERO Kart Racer 0.4.3 Beta — auditoria de distribuição

## Arquivos identificados
- Windows: `pc.onezero.exe`, executável PE32+ x86-64, 103.202.304 bytes.
- Android: `onezero.apk`, APK com bibliotecas ARMv7 e ARM64, 73.911.985 bytes.
- Projeto-fonte: Godot 4.5 / GDScript, 181 entradas no ZIP.
- Manual: 48 capítulos.

## Conteúdo confirmado no projeto
Grand Prix, Time Trial e modo Online condicionado a servidor; pistas Green Loop, Dune Valley e Frost Peak; estilos Classic, Speedster e Buggy; dez cores; drift/mini-turbo; itens Nitro, Mísseis, Óleo, Escudo e Tempestade; garagem com cinco categorias de melhoria até nível 50; configurações gráficas, áudio, câmera e controles; perfis locais, backup criptografado, suporte offline e recordes.

## Limitações que precisam aparecer no site
- ServerConfig.URL está vazio: o multiplayer não está configurado/publicado nesta cópia.
- A assinatura JAR do APK foi verificada, mas o certificado é autoassinado do Godot. Não foi verificada a assinatura Android v2/v3 nem a identidade do distribuidor.
- O Windows e Android não foram executados em hardware real nesta revisão.
- Requisitos mínimos exatos de Windows, Android, RAM e GPU não foram determinados por testes.
- Códigos promocionais e contas têm controles locais; o limite de resgate não é global entre dispositivos.

Consulte `manifesto_release_0.4.3-beta.json` para tamanhos e SHA-256. Não desative antivírus nem instale cópias modificadas.