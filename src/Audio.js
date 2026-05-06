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
        src: ['/sounds/cold-ambiance.mp3'],
        volume: 0.3,
    }),
    floorChange: new Howl({
        src: ['/sounds/floor-change.mp3'],
        volume: 0.4,
    })
};

let currentMusic = null;

export function playSound(name){
    sounds[name]?.play();
}

export function playMusic(src){
    if (currentMusic){
        // stop what's already playing
        currentMusic.stop();
    }

    currentMusic = new Howl({
        src:[src],
        loop: true,
        volume: 0.6,
    });
    currentMusic.play();
}