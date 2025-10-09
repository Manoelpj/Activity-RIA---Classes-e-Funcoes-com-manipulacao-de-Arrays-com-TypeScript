test("Pega os dois primeiros elementos do array", () => {
  let array: number[] = [2, 4, 6, 2, 8, 9, 5];
  let doisPrimeiros: number[] = array.slice(0, 2);
  expect(doisPrimeiros).toEqual([2, 4]);
});