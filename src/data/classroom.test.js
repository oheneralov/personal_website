import { describe, expect, it } from 'vitest';
import CLASSROOM_PHRASES, { TEACHER } from './classroom';

describe('classroom phrases', () => {
  it('has 60 phrases for the lesson', () => {
    expect(CLASSROOM_PHRASES).toHaveLength(60);
  });

  it('gives every phrase Polish text and an English translation', () => {
    CLASSROOM_PHRASES.forEach((phrase) => {
      expect(phrase.pl.trim()).not.toBe('');
      expect(phrase.en.trim()).not.toBe('');
    });
  });

  it('has no phrase twice', () => {
    expect(new Set(CLASSROOM_PHRASES.map((phrase) => phrase.pl)).size).toBe(
      CLASSROOM_PHRASES.length,
    );
  });

  it('starts with the reading example', () => {
    expect(CLASSROOM_PHRASES[0]).toEqual({ pl: 'On czyta książkę.', en: 'He reads a book.' });
  });

  it('voices the teacher in Polish and in English', () => {
    expect(TEACHER.voices.pl.lang).toBe('pl-PL');
    expect(TEACHER.voices.en.lang).toMatch(/^en-/);
  });
});
