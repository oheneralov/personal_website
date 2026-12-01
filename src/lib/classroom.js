export const LESSON_STATUS = {
  READY: 'ready',
  PLAYING: 'playing',
  FINISHED: 'finished',
};

// The teacher reads every phrase twice: first the Polish, then its English translation.
export const PART = {
  POLISH: 'pl',
  ENGLISH: 'en',
};

// Without a voice, a part stays long enough to be read: a pause plus a little per character.
const PART_BASE_MS = 1600;
const PART_MS_PER_CHAR = 70;
// After a part has been read aloud, a short pause before the next one.
export const PAUSE_AFTER_SPEECH_MS = 700;
// How much longer than its duration a part waits for its speech to end before going on anyway.
export const SPEECH_TIMEOUT_MS = 10000;

/** Creates a lesson that waits to be started. */
export function createLesson(phrases) {
  return { phrases, step: 0, part: PART.POLISH, status: LESSON_STATUS.READY };
}

/** Starts the lesson from its first phrase; it can also be heard again once it has finished. */
export function startLesson(lesson) {
  return { ...lesson, step: 0, part: PART.POLISH, status: LESSON_STATUS.PLAYING };
}

/**
 * Goes on from the Polish of a phrase to its English, from the English to the next phrase, or
 * finishes the lesson after the English of the last one.
 */
export function nextPart(lesson) {
  if (lesson.status !== LESSON_STATUS.PLAYING) {
    return lesson;
  }
  if (lesson.part === PART.POLISH) {
    return { ...lesson, part: PART.ENGLISH };
  }
  if (lesson.step === lesson.phrases.length - 1) {
    return { ...lesson, status: LESSON_STATUS.FINISHED };
  }
  return { ...lesson, step: lesson.step + 1, part: PART.POLISH };
}

export function currentPhrase(lesson) {
  return lesson.phrases[lesson.step];
}

/** The text the teacher is reading now: the Polish phrase or its translation. */
export function currentText(lesson) {
  return currentPhrase(lesson)[lesson.part];
}

/** Milliseconds a part stays before the lesson goes on. */
export function partDuration(text) {
  return PART_BASE_MS + PART_MS_PER_CHAR * text.length;
}
