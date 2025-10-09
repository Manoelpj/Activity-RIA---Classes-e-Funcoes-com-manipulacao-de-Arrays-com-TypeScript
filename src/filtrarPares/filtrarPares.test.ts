test("Seleciona apenas os números pares do array", () => {
  let array: number[] = [8, 3, 9, 5, 6, 12];
  let pares: number[] = array.filter(num => num % 2 === 0);
  expect(pares).toEqual([8, 6, 12]);
});