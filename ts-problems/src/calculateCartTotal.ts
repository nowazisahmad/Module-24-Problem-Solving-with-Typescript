type Product = {
    name: string,
    price: number
}
const calculateCartTotal = (products: Product[]): number => {
    const total: number = products.reduce((Acc, item) => Acc + item.price, 0);
    return total;
}
const products = [
    {name: "Keyboard", price: 1400},
    {name: "Mouse", price: 750},
    {name: "USB", price: 320},
];
console.log(calculateCartTotal(products));