
import home from "/src/pages/home/home.js";
import cadastro from "/src/pages/cadastro/index.js";
import projetos from "/src/pages/projetos/index.js";

const main = document.querySelector("#root");


function router() {
  const hash = window.location.hash.replace('#','') || 'home';
  main.innerHTML = ''; // limpa
  switch(hash) {
    case 'home':
      main.appendChild(home());
      break;
    case 'cadastro':
      main.appendChild(cadastro());
      break;
    case 'projetos':
      main.appendChild(projetos());
      break;
    default:
      main.appendChild(home());
  }
}


window.addEventListener("load", router);
window.addEventListener("hashchange", router);