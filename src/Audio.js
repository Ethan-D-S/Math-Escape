import { Howl } from 'howler';

const sounds = {
    blip: new Howl({
        src: ['../public/sounds/blip.mp3'],
        volume: 0.6,
    }),
};

export function playSound(name){
    sounds[name]?.play();
}