interface Address {
    street: string;
    country: string;
    city: string;
}

interface SuperHero {
    name: string;
    age: number;
    address: Address;
    showAdress: () => string;
}

const superHeore: SuperHero = {
    name: 'Spiderman',
    age: 30,
    address: {
        street: 'Main St',
        country: 'USA',
        city: 'NY'
    },
    showAdress() {
        return this.name + ', ' + this.address.city + ', ' + this.address.country;
    }
};

const address = superHeore.showAdress();

console.log(address);