let array11: number[] = [3,5,7,3,8,9,1];
test("Eleva ao quadrado os valores dentro do array usando for simples", () => {
  let arrayA: number[] = [];
  for(let i: number = 0; i < array11.length; i++){
  	arrayA[i] = array11[i]*array11[i];
  }
  expect(arrayA).toEqual([9, 25, 49, 9, 64, 81, 1]);
});

test("Eleva ao quadrado os valores dentro do array usando forEach()", () => {
  let arrayB: number[] = [];
  array11.forEach((valor, indice) => {
    arrayB[indice] = valor * valor;
  });
  expect(arrayB).toEqual([9, 25, 49, 9, 64, 81, 1]);
});