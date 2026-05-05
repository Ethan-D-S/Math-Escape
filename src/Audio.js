import { Howl } from 'howler';

const sounds = {
    blip: new Howl({
        src: ['/sounds/blip.mp3'],
        volume: 0.6,
    }),
    ghostlyAmbiance: new Howl({
        src: ['/sounds/ghostly-ambiance.mp3'],
        volume: 0.3,
    }),
    ominousImpact: new Howl({
        src: ['/sounds/ominous-impact.mp3'],
        volume: 0.3,
    }),
    templeAmbiance: new Howl({
        src: ['/sounds/temple-ambiance.mp3'],
        volume: 0.3,
    }),
};

export function playSound(name){
    sounds[name]?.play();
}