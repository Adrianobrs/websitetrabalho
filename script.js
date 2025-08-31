// Função que troca o conteúdo ao clicar no menu
function mostrarConteudo(secao) {
    let conteudo = document.getElementById("conteudo");

    if (secao === "sobre") {
        conteudo.innerHTML = `
            <h2>Sobre Mim</h2>
            <p>Meu nome é <strong>Adriano Brandão</strong>. Gosto de futebol, 
            jogos de videogame e músicas no estilo Rock e Pop.</p>
        `;
    } 
    else if (secao === "formacao") {
        conteudo.innerHTML = `
            <h2>Formação</h2>
            <p>- Ensino Médio completo</p>
            <p>- Técnico em Eletromecânica - SENAI</p>
            <p>- Técnico em Hardware Computacional</p>
            <p>Experiência: Waytec, Net Gate, Digitron, Dynatech, LI Informática, 
            atualmente na UESC.</p>
            <p>Idiomas: Português (nativo)</p>
        `;
    } 
    else if (secao === "portfolio") {
        conteudo.innerHTML = `
            <h2>Portfólio</h2>
            <p>Aqui estão alguns exemplos dos meus trabalhos:</p>
            <ul>
                <li><a href="https://adrianobrs.github.io/index/" target="_blank">Exemplo de Site 1</a></li>
                <li><a href="https://www.youtube.com/watch?v=eVmmG8eCGoA&t=17s" target="_blank">Exemplo de Site 2</a></li>
            </ul>
        `;
    } 
    else if (secao === "contato") {
        conteudo.innerHTML = `
            <h2>Contato</h2>
            <form>
                <label>Nome:</label>
                <input type="text" name="nome" required>
                
                <label>Email:</label>
                <input type="email" name="email" required>
                
                <label>Mensagem:</label>
                <textarea name="mensagem" rows="5" required></textarea>
                
                <button type="submit">Enviar</button>
            </form>
            <p>Ou envie um email diretamente para: 
            <a href="mailto:adrianobrs@hotmail.com">adrianobrs@hotmail.com</a></p>
        `;
    }
}
