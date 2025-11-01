function aplicarMascara(input, mascara) {
  input.addEventListener('input', () => {
    let valor = input.value.replace(/\D/g, ''); // remove tudo que não for número
    let formatado = '';
    let pos = 0;

    for (let i = 0; i < mascara.length; i++) {
      if (pos >= valor.length) break;
      if (mascara[i] === '0') {
        formatado += valor[pos];
        pos++;
      } else {
        formatado += mascara[i];
      }
    }

    input.value = formatado;
  });
}


const cpfInput = document.getElementById('cpf');
if (cpfInput) aplicarMascara(cpfInput, '000.000.000-00');


const telefoneInput = document.getElementById('telefone');
if (telefoneInput) aplicarMascara(telefoneInput, '(00) 00000-0000');


const cepInput = document.getElementById('cep');
if (cepInput) aplicarMascara(cepInput, '00000-000');


const dataInput = document.getElementById('datanasc');
if (dataInput) aplicarMascara(dataInput, '00/00/0000');