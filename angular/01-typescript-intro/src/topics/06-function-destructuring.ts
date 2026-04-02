export interface Product {
    description: string;
    price: number;
}

const phone: Product = {
    description: 'Nokia A1',
    price: 150.0,
}

const table: Product = {
    description: 'iPad Air',
    price: 250.5,
}

interface TaxCalculationOptions {
    tax: number;
    products: Product[];
}

export function taxCalculation(options: TaxCalculationOptions): [number, number] {
    let total = 0;

    options.products.forEach( ({ price}) => {
        total += price;
    });

    return [total, total * options.tax];
}

/* const shoppingsCart = [phone, table];
const tax = 0.15;

const [total, taxResult] = taxCalculation({
    products: shoppingsCart,
    tax
}); */

/* console.log('Total', total);
console.log('Total', taxResult); */