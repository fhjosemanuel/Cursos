export function whatsMyType<T>(argument: T ) : T {
    return argument;
}

const amIString = whatsMyType<string>('Hola Mundo');
const amISNumber = whatsMyType<number>(100);
const amISAray = whatsMyType<number[]>([1,2,3,4,5]);

console.log(amIString);
console.log(amISNumber);
console.log(amISAray);