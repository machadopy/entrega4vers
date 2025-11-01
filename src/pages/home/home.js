export default () =>{
    const container = document.createElement('div');

    const template = `
    <section class="outdoor">
        <img src="/img/pexelsindex.png" alt="criancas">
    </section>
    <section>
        <h2>Mude o rumo daqueles que mais precisam, de a eles um novo ciclo, apoie !</h2>
        <article class="adjbox">

            <h4 class="container">Empatia:

                 <p>Compreender as realidades e histórias individuais.</p>

            </h4>

            <h4 class="container">Educação:

                <p>Como ferramenta de transformação social.</p>

            </h4>

            <h4 class="container">Oportunidade:
            
                <p>Abrir portas para novos caminhos.</p>

            </h4>

        </article>

        <article class="doe">
            <h4>Cadastre-se para Doar</h4>
            <li><a href="#cadastro">Doe</a></li>
        </article>

     </section>
    `;

    container.innerHTML= template;

    return container;
}