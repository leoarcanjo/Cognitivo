# Prisma

Aplicação estática em português para 60 exercícios cognitivos originais. Não calcula QI, percentis ou diagnósticos. Não reproduz o GIA. Os itens têm dificuldades distintas e não foram calibrados.

## Executar localmente

Na raiz do projeto, execute `python3 -m http.server 8080 --bind 127.0.0.1` e abra http://127.0.0.1:8080/ no navegador. Sem dependências de produção, contas ou chamadas a serviços externos.

## Hospedagem futura no Lenovo

Copie apenas index.html, banco.js e app.js para o diretório cognitivo dentro da raiz estática do Nginx. Acesse /cognitivo/ com barra final. Não é necessário alterar as demais aplicações ou abrir portas. Confirme a raiz do servidor HTTPS antes de instalar.

## Sessão e interpretação

Use uma aba e o mesmo navegador e endereço até o fim. O progresso fica no localStorage do navegador, sem criptografia. Limpar dados do site ou iniciar de novo apaga a sessão. Exporte o JSON antes de recomeçar. O gabarito está no código cliente. Evite consultá-lo antes do fim.

A contagem inclui o tempo fora da aba durante uma questão. Faça pausas nas telas de instrução. Recarregar durante a memória não reinicia a exposição. Interrupções, dispositivo, treino e ordem das tarefas podem afetar os resultados. Cada acerto vale um ponto. O tempo de memória inclui a exposição. Os dois conjuntos de dedução permitem comparação descritiva, sem estabelecer causalidade. O relatório não contém referências pessoais.
