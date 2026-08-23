"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const calculateCartTotal = (products) => {
    const total = products.reduce((Acc, item) => Acc + item.price, 0);
    return total;
};
const products = [
    { name: "Keyboard", price: 1400 },
    { name: "Mouse", price: 750 },
    { name: "USB", price: 320 },
];
console.log(calculateCartTotal(products));
//# sourceMappingURL=calculateCartTotal.js.map