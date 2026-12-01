import { describe, expect, it } from 'vitest';
import {
  LESSON_STATUS,
  PART,
  createLesson,
  currentPhrase,
  currentText,
  nextPart,
  partDuration,
  startLesson,
} from './classroom';

const PHRASES = [
  { pl: 'On czyta książkę.', en: 'He reads a book.' },
  { pl: 'Kot pije mleko.', en: 'The cat drinks milk.' },
];

function finishedLesson() {
  return nextPart(nextPart(nextPart(nextPart(startLesson(createLesson(PHRASES))))));
}

describe('classroom lesson', () => {
  it('waits to be started at the first phrase', () => {
    const lesson = createLesson(PHRASES);

    expect(lesson.status).toBe(LESSON_STATUS.READY);
    expect(currentPhrase(lesson)).toBe(PHRASES[0]);
  });

  it('does not go on before it is started', () => {
    const lesson = createLesson(PHRASES);

    expect(nextPart(lesson)).toBe(lesson);
  });

  it('reads a phrase in Polish first and then its English translation', () => {
    const lesson = startLesson(createLesson(PHRASES));

    expect(lesson.part).toBe(PART.POLISH);
    expect(currentText(lesson)).toBe('On czyta książkę.');

    const translated = nextPart(lesson);

    expect(translated.part).toBe(PART.ENGLISH);
    expect(currentText(translated)).toBe('He reads a book.');
  });

  it('goes on to the Polish of the next phrase after the translation', () => {
    const lesson = nextPart(nextPart(startLesson(createLesson(PHRASES))));

    expect(lesson.status).toBe(LESSON_STATUS.PLAYING);
    expect(lesson.step).toBe(1);
    expect(currentText(lesson)).toBe('Kot pije mleko.');
  });

  it('finishes after the translation of the last phrase and stays finished', () => {
    const lesson = finishedLesson();

    expect(lesson.status).toBe(LESSON_STATUS.FINISHED);
    expect(nextPart(lesson)).toBe(lesson);
  });

  it('starts again from the Polish of the first phrase once it has finished', () => {
    const lesson = startLesson(finishedLesson());

    expect(lesson.status).toBe(LESSON_STATUS.PLAYING);
    expect(lesson.part).toBe(PART.POLISH);
    expect(currentText(lesson)).toBe('On czyta książkę.');
  });

  it('keeps a longer text for longer', () => {
    expect(partDuration('Uczniowie słuchają nauczyciela.')).toBeGreaterThan(
      partDuration('Dziecko śpi.'),
    );
  });
});
