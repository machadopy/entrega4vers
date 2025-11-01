export default () => {
  const container = document.createElement('div');
  container.innerHTML = `

    <section class="cadastro-page">
      <div class="cadastrospa">
        <h2>Formulario Cadastro</h2>
        <form id="form-cadastro" class="cadastro">
          <fieldset class="fieldcad">
            <legend>Tem interesse? Cadastre-se, iremos te contatar!</legend>
            <div class="fieldcad">
              <label for="usuario">Nome completo:</label>
              <input type="text" id="usuario" name="usuario" maxlength="64" placeholder="Digite seu nome completo" required>
            </div>
            <div class="fieldcad">
              <label for="email">Email:</label>
              <input type="email" id="email" name="email" placeholder="exemplo@exemplo.com" required>
            </div>
            <div class="fieldcad">
              <label for="cpf">CPF:</label>
              <input type="text" id="cpf" name="cpf" maxlength="11" placeholder="00000000000" required>
            </div>
            <div class="fieldcad">
              <label for="telefone">Telefone:</label>
              <input type="text" id="telefone" name="telefone" maxlength="11" placeholder="(00)90000-0000" required>
            </div>
            <div class="fieldcad">
              <label for="datanasc">Data de Nascimento:</label>
              <input type="text" id="datanasc" name="datanasc" maxlength="10" placeholder="00/00/0000">
            </div>
            <div class="fieldcad">
              <label for="endereco">Endereço:</label>
              <input type="text" id="endereco" name="endereco" required>
            </div>
            <div class="fieldcad">
              <label for="cep">CEP:</label>
              <input type="text" id="cep" name="cep" maxlength="9" placeholder="00.000-000" required>
            </div>
            <div class="fieldcad">
              <label for="cidade">Cidade:</label>
              <input type="text" id="cidade" name="cidade" required>
            </div>
            <div class="fieldcad">
              <label for="estado">Estado:</label>
              <input type="text" id="estado" name="estado" required>
            </div>
            <div class="fieldcad">
              <button type="submit">Enviar</button>
            </div>
          </fieldset>
        </form>
            </section>
            </div>
          `;
      
  const form = container.querySelector('#form-cadastro');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    console.log('dados do formulário', data);

    alert('Dados os enviados');
  });

  return container;
}
