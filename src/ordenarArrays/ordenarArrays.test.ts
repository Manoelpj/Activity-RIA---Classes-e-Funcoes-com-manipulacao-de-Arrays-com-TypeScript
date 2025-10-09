import

test("Ordena os elementos em ordem decrescente", () => {
  let array: string[] = ['carro', 'boneco', 'ave', 'lapis'];
  let ordenado: string[] = array.sort((a, b) => b.localeCompare(a));

  expect(ordenado).toBe(['lapis', 'carro', 'boneco', 'ave']);
});