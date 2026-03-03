// 2. Revisão 2 – Lista de Produtos
let produtos = ["Arroz", "Feijão", "Açúcar", "Macarrão", "Alface"];

console.log("Todos os produtos:");
for (let i = 0; i < produtos.length; i++) {
  console.log(produtos[i]);
}

console.log("Produtos que começam com A:");
for (let i = 0; i < produtos.length; i++) {
  if (produtos[i].startsWith("A")) {
    console.log(produtos[i]);
  }
}

// 3. Revisão 3 – Função de Validação
function validarSenha(senha) {
  if (senha.length > 8) {
    return "Senha válida";
  } else {
    return "Senha muito curta";
  }
}

console.log(validarSenha("123456"));
console.log(validarSenha("123456789"));

// 4. Exploratória – Cadastro de Usuário (será necessário pesquisa)
let usuario = {
  nome: "Noah Camargo",
  idade: 16,
  email: "noah@email.com",
  ativo: true
};

if (usuario.idade >= 18) {
  console.log("Usuário é maior de idade");
} else {
  console.log("Usuário é menor de idade");
}