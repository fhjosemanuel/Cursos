export interface Passenger {
    name: string;
    children?: string[];
}

const passenger1: Passenger = {
    name: 'Manuel',
}

const passenger2: Passenger = {
    name: 'Fernando',
    children: ['Nati', 'Eli']
}

/* const printChildren = (passenger: Passenger) => {
    const howManyChilden = passenger.children?.length || 0;

    console.log(passenger.name, howManyChilden);
} */

const printChildren = (passenger: Passenger): number => {
    const howManyChilden = passenger.children!.length;

    console.log(passenger.name, howManyChilden);

    return howManyChilden;
}

printChildren(passenger1);
printChildren(passenger2);