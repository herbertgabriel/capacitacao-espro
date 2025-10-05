
	// Carrossel de artigos
	const artigos = document.querySelectorAll('.carrossel-item');
	let artigoAtual = 0;
	const btnPrev = document.getElementById('carrossel-prev');
	const btnNext = document.getElementById('carrossel-next');

	function mostrarArtigo(idx) {
		artigos.forEach((art, i) => {
			art.classList.toggle('ativo', i === idx);
		});
	}

	if (btnPrev && btnNext && artigos.length) {
		btnPrev.addEventListener('click', function() {
			artigoAtual = (artigoAtual - 1 + artigos.length) % artigos.length;
			mostrarArtigo(artigoAtual);
		});
		btnNext.addEventListener('click', function() {
			artigoAtual = (artigoAtual + 1) % artigos.length;
			mostrarArtigo(artigoAtual);
		});
	}
	document.addEventListener('DOMContentLoaded', function() {
	    // Carrossel dinâmico de artigos
	    const container = document.getElementById('carrossel-container');
	    const btnPrev = document.getElementById('carrossel-prev');
	    const btnNext = document.getElementById('carrossel-next');
	    let artigos = [];
	    let inicio = 0;
	    const itensPorPagina = 4;
	    let intervalo = null;
	
	    function renderizarCarrossel() {
	        if (!container) return;
	        container.innerHTML = '';
	        for (let i = 0; i < itensPorPagina; i++) {
	            const idx = (inicio + i) % artigos.length;
	            const artigo = artigos[idx];
	            if (artigo) {
	                const div = document.createElement('div');
	                div.className = 'carrossel-item ativo';
	                div.innerHTML = `
	                    <h3>${artigo.titulo}</h3>
	                    <p>${artigo.texto}</p>
	                    <a href="${artigo.link}" target="_blank">Ler artigo</a>
	                `;
	                container.appendChild(div);
	            }
	        }
	    }
	
	    function avancar() {
	        inicio = (inicio + itensPorPagina) % artigos.length;
	        renderizarCarrossel();
	    }
	    function voltar() {
	        inicio = (inicio - itensPorPagina + artigos.length) % artigos.length;
	        renderizarCarrossel();
	    }
	
	    function iniciarAutoAvanco() {
	        if (intervalo) clearInterval(intervalo);
	        intervalo = setInterval(avancar, 4000);
	    }
	
	    fetch('data.json')
	        .then(resp => resp.json())
	        .then(data => {
	            artigos = data;
	            renderizarCarrossel();
	            iniciarAutoAvanco();
	        });
	
	    if (btnPrev) btnPrev.addEventListener('click', function() {
	        voltar();
	        iniciarAutoAvanco();
	    });
	    if (btnNext) btnNext.addEventListener('click', function() {
	        avancar();
	        iniciarAutoAvanco();
	    });
	});

