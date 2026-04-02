export class Person {
    /* public name: string;
    private address: string; */

    /* constructor(name: string, address: string) {
        this.name = 'Fernando';
        this.address = 'Cosata rica';
    } */
   constructor(
        //public name: string,
        public firstName: string,
        public secondName: string,
        private address: string = "No address"
    ) {}
}

/* export class  Hero extends Person{
    constructor(
        public alterEgo: string,
        public age: number,
        public realName: string
    ) {
        super(realName, 'New York')
    }
} */

export class  Hero{
    constructor(
        public alterEgo: string,
        public age: number,
        public realName: string,
        public person: Person
    ) {
        //this.person = new Person(realName);
    }
}

const person = new Person('Tony', 'Stark', 'México');

const iroman = new Hero('IronMan', 45, 'Tony', person);

console.log(iroman);