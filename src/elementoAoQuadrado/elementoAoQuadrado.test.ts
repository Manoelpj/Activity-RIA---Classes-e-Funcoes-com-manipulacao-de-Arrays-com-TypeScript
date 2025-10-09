import {elementoAoQuadrado} from './elementoAoQuadrado.ts'

let array1: number[] = [3,5,7,3,8,9,1];
test("Eleva ao quadrado os valores dentro do array usando for simples", () => {
  let arrayA: number[] = [];
  for(let i: number = 0; i < array.length; i++){
  	arrayA[i] = array1[i]*array1[i];
  }
  expect(arrayA).toBe([9, 25, 49, 9, 64, 81, 1]);
});

test("Eleva ao quadrado os valores dentro do array usando forEach()", () => {
  let arrayB: number[] = [];
  array1.forEach((valor, indice) => {
    arrayB[indice] = valor * valor;
  });
  expect(arrayB).toBe([9, 25, 49, 9, 64, 81, 1]);
});