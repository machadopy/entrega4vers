export default () => {
  const container = document.createElement('div');
  container.innerHTML = `
         <section>
        <h2 class="projeto">Projetos</h2>
     </section>
    
     <section>

        
        <div class="projetos">
            <article>
                <div class="sideimg">
                    <div class="textcont">
                        <h4 class="h4textcont">Língua para o Futuro</h4>
                        
                        <p>

                    Cursos gratuitos de idiomas inglês e espanhol para ampliar horizontes profissionais.</p>

                    </div>

                        <img class="imgproj" src="/img/otimizado/pexels.png" alt="imagem do pexels">
                </div>

                
                <div class="sideimg">

                    <div class="textcont">
                        <h4 class="h4textcont">Rumo à Faculdade</h4>

                        <p>

                    Cursinhos preparatórios com foco em ENEM e vestibulares, além de orientação vocacional.</p>

                     </div>
                        <img class="imgproj" src="/img/otimizado/pexels2.png" alt="imagem do pexels">
                </div>
                
                <div class="sideimg">

                    <div class="textcont">

                        <h4 class="h4textcont">Primeiro Passo</h4>
                    </p>Programa de mentoria e encaminhamento para estágios e programas de jovem aprendiz.</p>
                    </div>
                    <img class="imgproj" src="/img/otimizado/pexels3.png" alt="imagem do pexels">
                </div>
            </div>


            </article>

            <article class="doe">

            <h4>Cadastre-se para Doar</h4>
            <button href="cadastro.html">DOE</button>
            
            </article>
     
    </section>`;
    
  return container;
}