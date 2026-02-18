// Remove duplicatas usando Set
export const unique = arr => [...new Set(arr)];

// Agrupa objetos por uma chave específica
export const groupBy = (arr, key) =>
  arr.reduce((acc, obj) => {
    // Se a chave não existir no acumulador, cria um array vazio
    (acc[obj[key]] = acc[obj[key]] || []).push(obj);
    return acc;
  }, {});

// Soma valores de uma propriedade específica
export const sumBy = (arr, key) =>
  arr.reduce((total, obj) => total + (obj[key] ?? 0), 0);