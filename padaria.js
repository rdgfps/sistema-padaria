const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let produtos = [];
let clientes = [];
let vendas = [];

function cadastrarProduto(nome, preco, estoque) {
  let produto = {
    id: produtos.length + 1,
    nome,
    preco,
    estoque
  };
  produtos.push(produto);
  console.log(`Produto "${nome}" cadastrado com sucesso!`);
}

function cadastrarCliente(nome, contato) {
  let cliente = {
    id: clientes.length + 1,
    nome,
    contato
  };
  clientes.push(cliente);
  console.log(`Cliente "${nome}" cadastrado com sucesso!`);
}

function registrarVenda(idCliente, idProduto, quantidade) {
  let cliente = clientes.find(c => c.id === idCliente);
  let produto = produtos.find(p => p.id === idProduto);

  if (!cliente) return console.log("Cliente não encontrado!");
  if (!produto) return console.log("Produto não encontrado!");
  if (produto.estoque < quantidade) return console.log("Estoque insuficiente!");

  produto.estoque -= quantidade;

  let venda = {
    cliente: cliente.nome,
    produto: produto.nome,
    quantidade,
    total: produto.preco * quantidade
  };
  vendas.push(venda);

  console.log(`Venda registrada: ${quantidade}x ${produto.nome} para ${cliente.nome}. Total: R$${venda.total.toFixed(2)}`);
}

function listarProdutos() {
  console.log("\n Produtos cadastrados:");
  produtos.forEach(p => {
    console.log(`${p.id} - ${p.nome} | R$${p.preco} | Estoque: ${p.estoque}`);
  });
  if (produtos.length === 0) console.log("Nenhum produto cadastrado.");
}

function listarClientes() {
  console.log("\n Clientes cadastrados:");
  clientes.forEach(c => {
    console.log(`${c.id} - ${c.nome} | Contato: ${c.contato}`);
  });
  if (clientes.length === 0) console.log("Nenhum cliente cadastrado.");
}

function listarVendas() {
  console.log("\n Vendas realizadas:");
  vendas.forEach(v => {
    console.log(`${v.cliente} comprou ${v.quantidade}x ${v.produto} | Total: R$${v.total.toFixed(2)}`);
  });
  if (vendas.length === 0) console.log("Nenhuma venda registrada.");
}

function mostrarMenu() {
  console.log(`
==============================
   SISTEMA PADARIA ARTESANAL
==============================
1 - Cadastrar Produto
2 - Cadastrar Cliente
3 - Registrar Venda
4 - Listar Produtos
5 - Listar Clientes
6 - Listar Vendas
0 - Sair
`);
  rl.question("Escolha uma opção: ", (opcao) => {
    switch (opcao) {
      case "1":
        rl.question("Nome do produto: ", (nome) => {
          rl.question("Preço: ", (preco) => {
            rl.question("Estoque inicial: ", (estoque) => {
              cadastrarProduto(nome, parseFloat(preco), parseInt(estoque));
              mostrarMenu();
            });
          });
        });
        break;
      case "2":
        rl.question("Nome do cliente: ", (nome) => {
          rl.question("Contato: ", (contato) => {
            cadastrarCliente(nome, contato);
            mostrarMenu();
          });
        });
        break;
      case "3":
  listarClientes();
  rl.question("ID do cliente: ", (idCliente) => {
    listarProdutos();
    rl.question("ID do produto: ", (idProduto) => {
      rl.question("Quantidade: ", (quantidade) => {
        registrarVenda(parseInt(idCliente), parseInt(idProduto), parseInt(quantidade));
        mostrarMenu();
      });
    });
  });
  break;

      case "4":
        listarProdutos();
        mostrarMenu();
        break;
      case "5":
        listarClientes();
        mostrarMenu();
        break;
      case "6":
        listarVendas();
        mostrarMenu();
        break;
      case "0":
        console.log("Saindo do sistema...");
        rl.close();
        break;
      default:
        console.log("Opção inválida!");
        mostrarMenu();
        break;
    }
  });
}

mostrarMenu();
