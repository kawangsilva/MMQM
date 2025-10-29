export const SOUNDS = {
  DICE_ROLL: 'https://cdn.pixabay.com/audio/2022/03/15/audio_73100b73a3.mp3',
  CARD_DRAW: 'https://cdn.pixabay.com/audio/2022/11/17/audio_821345b207.mp3',
  SUCCESS: 'https://cdn.pixabay.com/audio/2022/10/13/audio_35932822a1.mp3',
  FAILURE: 'https://cdn.pixabay.com/audio/2021/08/04/audio_c6d57b4b12.mp3',
  WIN: 'https://cdn.pixabay.com/audio/2022/08/24/audio_513c2dce30.mp3',
};

/**
 * Plays a sound effect from a given URL.
 * A new Audio object is created for each call to ensure multiple sounds can
 * play simultaneously or in quick succession without interrupting each other.
 * @param soundUrl The URL of the sound file to play.
 * @param volume The volume to play the sound at (0.0 to 1.0).
 */
export const playSound = (soundUrl: string, volume: number = 0.5) => {
  if (typeof window.Audio === 'undefined') {
    console.warn('Audio playback is not supported in this environment.');
    return;
  }

  try {
    const audio = new Audio(soundUrl);
    audio.volume = volume;
    const playPromise = audio.play();

    if (playPromise !== undefined) {
      playPromise.catch(error => {
        // Log the specific URL that failed for easier debugging.
        console.error(`Audio play failed for ${soundUrl}:`, error);
      });
    }
  } catch (error) {
    console.error(`Error creating audio for ${soundUrl}:`, error);
  }
};
