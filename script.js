// Jogo da Forca - script.js
// Implementação básica: escolher palavra aleatória, processar palpites, atualizar UI, vitória e derrota.

(function () {
	// Elementos existentes no HTML
	const tentativasSpan = document.getElementById('tentativas');
	const letraInput = document.getElementById('letra');
	const adivinharBtn = document.getElementById('adivinhar');

	// Criar elementos de UI adicionais se não existirem
	let progressoP = document.getElementById('progresso');
	if (!progressoP) {
		progressoP = document.createElement('p');
		progressoP.id = 'progresso';
		document.body.insertBefore(progressoP, letraInput.parentNode);
	}

	let palavraDisplay = document.getElementById('palavra-display');
	if (!palavraDisplay) {
		palavraDisplay = document.createElement('p');
		palavraDisplay.id = 'palavra-display';
		progressoP.insertAdjacentElement('afterend', palavraDisplay);
	}

	let letrasErradasP = document.getElementById('letras-erradas');
	if (!letrasErradasP) {
		letrasErradasP = document.createElement('p');
		letrasErradasP.id = 'letras-erradas';
		palavraDisplay.insertAdjacentElement('afterend', letrasErradasP);
	}

	let mensagemP = document.getElementById('mensagem');
	if (!mensagemP) {
		mensagemP = document.createElement('p');
		mensagemP.id = 'mensagem';
		letrasErradasP.insertAdjacentElement('afterend', mensagemP);
	}

	let reiniciarBtn = document.getElementById('reiniciar');
	if (!reiniciarBtn) {
		reiniciarBtn = document.createElement('button');
		reiniciarBtn.id = 'reiniciar';
		reiniciarBtn.textContent = 'Reiniciar';
		mensagemP.insertAdjacentElement('afterend', reiniciarBtn);
	}

	// Lista de palavras (pt-BR) - você pode expandir
	const palavras = [
		'javascript',
		'programacao',
		'computador',
		'internet',
		'cadeado',
		'desenvolvedor',
		'interface',
		'mouse',
		'teclado',
		'janela'
	];

	// Estado do jogo
	let palavraSecreta = '';
	let oculto = [];
	let tentativas = 4; // valor inicial mostrado no HTML (é sobrescrito ao iniciar)
	let maxTentativas = 4;
	let letrasErradas = [];
	let letrasCertas = new Set();
	let jogoAtivo = false;
	const hangmanParts = Array.from(document.querySelectorAll('#hangman .part'));

	function escolherPalavra() {
		const idx = Math.floor(Math.random() * palavras.length);
		return palavras[idx];
	}

	function iniciarJogo() {
		palavraSecreta = escolherPalavra().toLowerCase();
		oculto = Array.from(palavraSecreta).map(ch => (ch === ' ' ? ' ' : '_'));
		tentativas = parseInt(tentativasSpan.textContent, 10) || 4;
		maxTentativas = tentativas;
		letrasErradas = [];
		letrasCertas = new Set();
		jogoAtivo = true;
		letraInput.disabled = false;
		adivinharBtn.disabled = false;
		mensagemP.textContent = '';
		mensagemP.classList.remove('win','lose');
		updateDisplay();
		console.log('Palavra secreta:', palavraSecreta); // para desenvolvimento
		// resetar hangman
		updateHangman();
	}

	function updateDisplay() {
		palavraDisplay.textContent = oculto.join(' ');
		tentativasSpan.textContent = String(tentativas);
		letrasErradasP.textContent = 'Letras erradas: ' + (letrasErradas.join(', ') || '-');
		updateHangman();
	}

	function updateHangman(){
		if (!hangmanParts.length) return;
		const wrong = letrasErradas.length;
		// mostrar as primeiras `wrong` partes
		hangmanParts.forEach((el, idx) => {
			if (idx < wrong) el.classList.add('show');
			else el.classList.remove('show');
		});
	}

	function terminarJogo(vitoria) {
		jogoAtivo = false;
		letraInput.disabled = true;
		adivinharBtn.disabled = true;
		if (vitoria) {
			mensagemP.textContent = 'Parabéns — você acertou a palavra!';
			mensagemP.classList.remove('lose');
			mensagemP.classList.add('win');
			// pequena animação: mostrar todas as partes como comemoração
			hangmanParts.forEach(p => p.classList.add('show'));
		} else {
			mensagemP.textContent = `Você perdeu. A palavra era: ${palavraSecreta}`;
			mensagemP.classList.remove('win');
			mensagemP.classList.add('lose');
			// revelar palavra
			oculto = Array.from(palavraSecreta);
			updateDisplay();
		}
	}

	function validarLetra(raw) {
		if (!raw) return null;
		const l = raw.trim().toLowerCase();
		if (l.length !== 1) return null;
		// aceitar letras Unicode (acentos)
		const isLetter = /\p{L}/u.test(l);
		return isLetter ? l : null;
	}

	function adivinhar() {
		if (!jogoAtivo) return;
		const letra = validarLetra(letraInput.value);
		letraInput.value = '';
		if (!letra) {
			mensagemP.textContent = 'Insira uma letra válida.';
			return;
		}

		if (letrasCertas.has(letra) || letrasErradas.includes(letra)) {
			mensagemP.textContent = 'Você já tentou essa letra.';
			return;
		}

		if (palavraSecreta.includes(letra)) {
			letrasCertas.add(letra);
			for (let i = 0; i < palavraSecreta.length; i++) {
				if (palavraSecreta[i] === letra) oculto[i] = letra;
			}
			mensagemP.textContent = 'Boa! letra correta.';
		} else {
			letrasErradas.push(letra);
			tentativas -= 1;
			mensagemP.textContent = `Letra ${letra} não está na palavra.`;
		}

		updateDisplay();

		if (!oculto.includes('_')) {
			terminarJogo(true);
		} else if (tentativas <= 0) {
			terminarJogo(false);
		}
	}

	// Escutar eventos
	adivinharBtn.addEventListener('click', adivinhar);
	letraInput.addEventListener('keyup', function (e) {
		if (e.key === 'Enter') adivinhar();
	});
	reiniciarBtn.addEventListener('click', iniciarJogo);

	// Iniciar primeira partida automaticamente
	iniciarJogo();
})();

