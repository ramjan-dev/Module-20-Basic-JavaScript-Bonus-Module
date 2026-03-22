const numbers = [45, 46, 56, 75, 76, 34, 56,];

/* for (let i = 0; i < numbers.length; i++) {
    const numbers = numbers[i];
    console.log(numbers);
} */

for (const number of numbers) {
    console.log(number)

}

const products = [
    { id: 1, name: ' walton phone', price: 15000 },
    { id: 2, name: ' xiami phone One night', price: 15000 },
    { id: 3, name: ' iPhone', price: 15000 },
    { id: 4, name: ' mac book air', price: 15000 },
    { id: 5, name: ' lenovo yoga laptop 2025', price: 15000 },
    { id: 6, name: ' DeLL inspiron laptop ', price: 15000 },
    { id: 7, name: ' samsung phone note 7', price: 15000 },
    { id: 8, name: ' nokia old age phone gone ', price: 15000 },
    { id: 9, name: ' walton phone one', price: 15000 },
    { id: 10, name: ' walton phone', price: 15000 },

]
/* 
for ( const products of products ){
    console.log ( products);
} */

function matchedProducts(products, search) {
    const matched = [];
    for (const product of products) {
        if (product.name.includes(search)) {
            matched.push(product);
        }
    }
    return matched;
}

const result = matchedProducts(products, ' phone')

console.log(result);