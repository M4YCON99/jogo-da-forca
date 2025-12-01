# Jogo da Forca (simples)

Projeto simples do jogo da forca em HTML + JavaScript.

Como executar localmente:

1. Abra o arquivo `index.html` no seu navegador (duplo clique ou "Abrir com" -> navegador).

Ou (recomendado para evitar problemas de CORS) rode um servidor HTTP local:

No PowerShell (Windows):

```powershell
# Se você tiver Python 3 instalado
python -m http.server 8000; # então abra http://localhost:8000
```

Funcionalidades implementadas:

- Escolha de palavra aleatória (lista inicial em `script.js`).
- Entrada de uma letra por vez.
- Validação de letras repetidas.
- Contagem de tentativas restantes (inicialmente 6) e progresso visual da forca (SVG).
- Estilos e layout responsivo em `style.css`.
- Histórico de letras erradas exibido.
- Mensagens de vitória ou derrota com revelação da palavra.
- Botão para reiniciar o jogo.

Sugestões de melhoria:

- Maior número de palavras e categorias.
- (Já implementado) Mostrar a forca graficamente (SVG) conforme o jogador erra letras.
- Aceitar palavras compostas e tratar acentos de forma mais robusta.
- Adicionar testes automáticos (ex.: com jsdom + jest) para a lógica.

Se quiser, eu posso: adicionar imagens da forca, melhorar a UI/CSS ou ampliar a lista de palavras e categorias.
