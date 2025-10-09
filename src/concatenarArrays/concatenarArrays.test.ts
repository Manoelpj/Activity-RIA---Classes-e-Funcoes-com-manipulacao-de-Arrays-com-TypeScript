test("Concatena os elementos do array", () => {
  let array2: string[] = ['Arrays', 'com', 'TypeScript'];
  let Arrayconcatenado: string = array2.join(" ");
  
  expect(Arrayconcatenado).toBe("Arrays com TypeScript");
});