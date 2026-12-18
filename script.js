// ===== Dados =====
const itens = [];        // array que guarda os itens
let indiceEditando = -1; // -1 = está adicionando | outro número = está editando aquele item

// ===== Elementos da página =====
const form = document.getElementById("form-item");
const inputItem = document.getElementById("input-item");
const btnSalvar = document.getElementById("btn-salvar");
const btnCancelar = document.getElementById("btn-cancelar");
const btnRemoverPrimeiro = document.getElementById("btn-remover-primeiro");
const btnRemoverUltimo = document.getElementById("btn-remover-ultimo");
const mensagemStatus = document.getElementById("mensagem-status");
const listaItens = document.getElementById("lista-itens");
const avisoVazio = document.getElementById("aviso-vazio");
const contador = document.getElementById("contador-itens");

// ===== Mensagem na tela =====
const BASE = "rounded-lg border px-4 py-3 text-sm font-medium";
const COR_SUCESSO = "border-brand/30 bg-brand-soft text-brand-dark";
const COR_ERRO = "border-alert/30 bg-alert-soft text-alert";

function mostrarMensagem(texto, erro) {
  mensagemStatus.textContent = texto;
  if (erro === true) {
    mensagemStatus.className = BASE + " " + COR_ERRO;
  } else {
    mensagemStatus.className = BASE + " " + COR_SUCESSO;
  }
}

// ===== Desenha a lista na tela =====
function renderizar() {
  listaItens.innerHTML = ""; // limpa a lista

  itens.forEach(function (item, i) {
    // cria o <li>
    const li = document.createElement("li");
    li.className = "flex items-center justify-between gap-3 px-5 py-3 md:px-6";

    // texto do item
    const texto = document.createElement("span");
    texto.className = "truncate text-base";
    texto.textContent = "#" + (i + 1) + "  " + item;

    // botão Editar
    const btnEditar = document.createElement("button");
    btnEditar.type = "button";
    btnEditar.textContent = "Editar";
    btnEditar.className = "rounded-md px-3 py-1.5 text-sm font-medium text-brand hover:bg-brand-soft";
    btnEditar.addEventListener("click", function () {
      entrarModoEdicao(i);
    });

    // botão Excluir
    const btnExcluir = document.createElement("button");
    btnExcluir.type = "button";
    btnExcluir.textContent = "Excluir";
    btnExcluir.className = "rounded-md px-3 py-1.5 text-sm font-medium text-alert hover:bg-alert-soft";
    btnExcluir.addEventListener("click", function () {
      excluirItem(i);
    });

    // monta tudo dentro do <li> e coloca na lista
    li.appendChild(texto);
    li.appendChild(btnEditar);
    li.appendChild(btnExcluir);
    listaItens.appendChild(li);
  });

  // atualiza o contador
  contador.textContent = itens.length;

  // mostra ou esconde o aviso de lista vazia
  if (itens.length === 0) {
    avisoVazio.classList.remove("hidden");
  } else {
    avisoVazio.classList.add("hidden");
  }
}

// ===== Modo edição =====
function entrarModoEdicao(i) {
  indiceEditando = i;
  inputItem.value = itens[i];
  inputItem.focus();
  btnSalvar.textContent = "Salvar";
  btnCancelar.classList.remove("hidden");
  mostrarMensagem("Editando o item #" + (i + 1) + ".", false);
}

function sairModoEdicao() {
  indiceEditando = -1;
  inputItem.value = "";
  btnSalvar.textContent = "Adicionar";
  btnCancelar.classList.add("hidden");
}

// ===== Adicionar ou atualizar (o mesmo formulário faz os dois) =====
function salvarItem(evento) {
  evento.preventDefault(); // impede a página de recarregar

  const valor = inputItem.value.trim();

  if (valor === "") {
    mostrarMensagem("O item não pode ser vazio.", true);
    return;
  }

  if (indiceEditando === -1) {
    // adicionando
    itens.push(valor);
    mostrarMensagem('Item "' + valor + '" adicionado na posição ' + itens.length + ".", false);
    inputItem.value = "";
  } else {
    // atualizando
    const antigo = itens[indiceEditando];
    itens[indiceEditando] = valor;
    mostrarMensagem('Item ' + (indiceEditando + 1) + ' atualizado: "' + antigo + '" -> "' + valor + '".', false);
    sairModoEdicao();
  }

  renderizar();
}

function cancelarEdicao() {
  sairModoEdicao();
  mostrarMensagem("Edição cancelada.", false);
}

// ===== Remover =====
function removerPrimeiro() {
  if (itens.length === 0) {
    mostrarMensagem("Nenhum item cadastrado.", true);
    return;
  }
  sairModoEdicao();
  const removido = itens.shift();
  mostrarMensagem('Removido: "' + removido + '"', false);
  renderizar();
}

function removerUltimo() {
  if (itens.length === 0) {
    mostrarMensagem("Nenhum item cadastrado.", true);
    return;
  }
  sairModoEdicao();
  const removido = itens.pop();
  mostrarMensagem('Removido: "' + removido + '"', false);
  renderizar();
}

function excluirItem(i) {
  sairModoEdicao();
  const removido = itens.splice(i, 1)[0];
  mostrarMensagem('Removido: "' + removido + '"', false);
  renderizar();
}

// ===== Eventos =====
form.addEventListener("submit", salvarItem);
btnCancelar.addEventListener("click", cancelarEdicao);
btnRemoverPrimeiro.addEventListener("click", removerPrimeiro);
btnRemoverUltimo.addEventListener("click", removerUltimo);

renderizar(); // desenha a tela inicial (lista vazia)
