let carrinho = [];

function addCarrinho(btn, nome, preco) {
  const quantidade = parseInt(btn.parentElement.querySelector("span").innerText);

  for (let i = 0; i < quantidade; i++) {
    carrinho.push({ nome, preco });
  }

  document.getElementById("contador").innerText = carrinho.length;
  atualizarCarrinho();
}

function atualizarCarrinho() {
  const lista = document.getElementById("lista-carrinho");
  lista.innerHTML = "";

  carrinho.forEach(item => {
    const li = document.createElement("li");
    li.innerText = `${item.nome} - R$ ${item.preco}`;
    lista.appendChild(li);
  });
}

function finalizarPedido() {
  let msg = "🛒 Pedido - Don Juan Cortes Nobres\n\n";

  carrinho.forEach(item => {
    msg += `- ${item.nome}\n`;
  });

  msg += "\nNome:\nEndereço:";

  const numero = "5511977914040";

  window.open(`https://wa.me/${numero}?text=${encodeURIComponent(msg)}`, "_blank");
}

function toggleCarrinho() {
  const c = document.getElementById("carrinho");
  c.style.display = c.style.display === "block" ? "none" : "block";
}

function aumentar(btn) {
  const span = btn.parentElement.querySelector("span");
  span.innerText = parseInt(span.innerText) + 1;
}

function diminuir(btn) {
  const span = btn.parentElement.querySelector("span");
  if (parseInt(span.innerText) > 1) span.innerText--;
}