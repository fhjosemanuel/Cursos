interface AudioPlayer {
    auidonVolume: number;
    songDuration: number;
    song: string;
    details: Details;
}

interface Details {
    author: string;
    year: number;
}

const audioPlayer: AudioPlayer = {
    auidonVolume: 90,
    songDuration: 360,
    song: 'My way',
    details: {
        author: 'Frank Sinatra',
        year: 1969
    }
};

const { song } = audioPlayer;

const { song:anotherSong, songDuration:duration, details } = audioPlayer;

const { author:author } = details;

/* console.log('Song: ', song);
console.log('AnotherSong: ', anotherSong);
console.log('Duration: ', duration);
console.log('Author: ', author); */


const [, , trunks = 'Not found']: string[] = ['Goku', 'Vegeta'];

console.log('Personaje 3:', trunks);