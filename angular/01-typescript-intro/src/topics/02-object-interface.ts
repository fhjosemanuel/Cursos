//let skills = ['Basch', 'Counter', 'Healing', true, 123]; 
const skills: string[] = ['Basch', 'Counter', 'Healing'];

interface Character {
    name: string;
    hp: number;
    skills: string[];
    hometown?: string;
}

const strider:Character = {
    name: 'Strider',
    hp: 100,
    skills: ['Basch', 'Counter']
}

strider.hometown = 'Rivendell';

console.table(strider);