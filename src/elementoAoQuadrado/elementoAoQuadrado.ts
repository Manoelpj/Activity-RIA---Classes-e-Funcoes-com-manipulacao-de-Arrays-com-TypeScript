// 1.

// a. 
let array1: number[] = [3,5,7,3,8,9,1];

let arrayA: number[] = [];
for(let i: number = 0; i < array.length; i++){
	arrayA[i] = array1[i]*array1[i];
}

// b.
let arrayB: number[] = [];
array1.forEach((valor, indice) => {
  arrayB[indice] = valor * valor;
});