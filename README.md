
# Site da Dra. Gracieli Sari

## Atualização das publicações do Instagram

Instale o Node.js e execute `npm install` uma vez. Depois, execute
`npm run instagram:atualizar` na pasta do projeto. O comando consulta o
perfil público usando o Chrome ou Edge instalado e atualiza as seis
publicações com data mais recente no `index.html`, incluindo Reels e
publicações em colaboração. Os posts fixados antigos ficam fora da
seleção quando há publicações mais recentes.

O processo depende da página pública do Instagram e pode deixar de
funcionar se ela mudar ou bloquear o acesso. Em caso de falha, o arquivo
anterior é preservado. Em outros sistemas, se necessário, defina
`INSTAGRAM_BROWSER_PATH` com o caminho do Chrome ou Chromium.

Para atualização automática no site publicado, execute o comando
periodicamente no ambiente de publicação e publique o arquivo atualizado.
O servidor precisa ter Node.js, as dependências e um navegador compatível.
Uma execução local altera somente os arquivos locais.
