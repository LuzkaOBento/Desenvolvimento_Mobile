// O <T> é um "Generic". Ele diz: "essa função aceita um array de QUALQUER coisa"
export const unique = <T>(arr: T[]): T[] => [...new Set(arr)];

// keyof T garante que você só possa agrupar por uma propriedade que REALMENTE existe no objeto
export const groupBy = <T>(arr: T[], key: keyof T): Record<string, T[]> =>
  arr.reduce((acc, obj) => {
    const value = String(obj[key]);
    (acc[value] = acc[value] || []).push(obj);
    return acc;
  }, {} as Record<string, T[]>);

// Aqui garantimos que o resultado final será sempre um number
export const sumBy = <T>(arr: T[], key: keyof T): number =>
  arr.reduce((total, obj) => {
    const val = obj[key];
    return total + (typeof val === 'number' ? val : 0);
  }, 0);
  // --- TESTES PARA VALIDAR O EXERCÍCIO ---

console.log("--- Teste TS: unique ---");
const itens = ["Bass", "Guitar", "Bass", "Drums"];
console.log(unique(itens));

console.log("\n--- Teste TS: groupBy ---");
const instrumentos = [
    { nome: "Fender Precision", tipo: "Baixo" },
    { nome: "Gibson SG", tipo: "Guitarra" },
    { nome: "Yamaha BB", tipo: "Baixo" }
];
console.log(groupBy(instrumentos, "tipo"));

console.log("\n--- Teste TS: sumBy ---");
const carrinho = [
    { produto: "Corda de Baixo", preco: 120 },
    { produto: "Palheta", preco: 10 }
];
console.log("Total: R$", sumBy(carrinho, "preco"));