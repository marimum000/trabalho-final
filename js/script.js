// Carregar dados do LocalStorage
let salario = JSON.parse(localStorage.getItem("salario")) || 0;
let despesas = JSON.parse(localStorage.getItem("despesas")) || [];

document.getElementById("salario").value = salario;
atualizarTabela();
atualizarResumo();

// Função para salvar salário
function salvarSalario() {
  salario = parseFloat(document.getElementById("salario").value) || 0;
  localStorage.setItem("salario", JSON.stringify(salario));
  atualizarResumo();
  document.getElementById("salario").value = " " 
}

// Função para adicionar despesa
function adicionarDespesa() {
  const data = document.getElementById("data").value;
  const nome = document.getElementById("nome").value;
  const valor = parseFloat(document.getElementById("valor").value);

  if (data && nome && valor) {
    despesas.push({ data, nome, valor });
    localStorage.setItem("despesas", JSON.stringify(despesas));
    atualizarTabela();
    atualizarResumo();

    document.getElementById("data").value = "";
    document.getElementById("nome").value = "";
    document.getElementById("valor").value = "";
  } else {
    alert("Preencha todos os campos!");
  }
}

// Atualizar tabela das despesas
function atualizarTabela() {
  const tbody = document.querySelector("#tabelaDespesas tbody");
  tbody.innerHTML = "";
  despesas.forEach(d => {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${d.data}</td><td>${d.nome}</td><td>R$ ${d.valor.toFixed(2)}</td>`;
    tbody.appendChild(tr);
  });
}

//resetar dados 
function resetarDespesas() {
  despesas = [];
  localStorage.removeItem(despesas);
  atualizarTabela();
  atualizarResumo();
}

// para attualizar o resumo
function atualizarResumo() {
  const totalDespesas = despesas.reduce((acc, d) => acc + d.valor, 0);
  const saldoFinal = salario - totalDespesas;

  if(totalDespesas > salario){
     resumoSaldo.style.color = "red"  
  }else
  {
     resumoSaldo.style.color = "green"
  }

  document.getElementById("resumoSalario").textContent = salario.toFixed(2);
  document.getElementById("resumoDespesas").textContent = totalDespesas.toFixed(2);
  document.getElementById("resumoSaldo").textContent = saldoFinal.toFixed(2);
}