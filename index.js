import { groupBy, sumBy, unique } from './arrayUtils.js';

// --- Teste da função unique ---
console.log("--- Teste: unique ---");
const numeros = [1, 2, 2, 3, 4, 4, 5];
const nomes = ["Lucas", "Ana", "Lucas", "Pedro"];

console.log("Números únicos:", unique(numeros)); // [1, 2, 3, 4, 5]
console.log("Nomes únicos:", unique(nomes));     // ["Lucas", "Ana", "Pedro"]


// --- Teste da função groupBy ---
console.log("\n--- Teste: groupBy ---");
const produtos = [
  { nome: "Teclado", categoria: "Eletronicos" },
  { nome: "Mouse", categoria: "Eletronicos" },
  { nome: "Cadeira", categoria: "Moveis" }
];

const agrupados = groupBy(produtos, "categoria");
console.log("Produtos agrupados por categoria:", JSON.stringify(agrupados, null, 2));
/* Espera-se: { 
  Eletronicos: [{nome: "Teclado"...}, {nome: "Mouse"...}], 
  Moveis: [{nome: "Cadeira"...}] 
} 
*/


// --- Teste da função sumBy ---
console.log("\n--- Teste: sumBy ---");
const carrinho = [
  { item: "Monitor", preco: 900 },
  { item: "Fone", preco: 150 },
  { item: "Cabo HDMI", preco: 50 }
];

const total = sumBy(carrinho, "preco");
console.log(`O valor total do carrinho é: R$ ${total}`); // 1100