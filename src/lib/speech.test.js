import { afterEach, describe, expect, it, vi } from 'vitest';
import { speakPolish, speakText } from './speech';

class FakeUtterance {
  constructor(text) {
    this.text = text;
  }
}

function installSpeech() {
  const synth = { speak: vi.fn(), cancel: vi.fn() };
  vi.stubGlobal('speechSynthesis', synth);
  vi.stubGlobal('SpeechSynthesisUtterance', FakeUtterance);
  return synth;
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('speech', () => {
  it('reads text in the language it is given', () => {
    const synth = installSpeech();

    expect(speakText('He reads a book.', { lang: 'en-GB', rate: 1 })).toBe(true);

    const [utterance] = synth.speak.mock.calls[0];
    expect(utterance).toMatchObject({ text: 'He reads a book.', lang: 'en-GB', rate: 1 });
  });

  it('reads Polish text in Polish', () => {
    const synth = installSpeech();

    speakPolish('On czyta książkę.');

    expect(synth.speak.mock.calls[0][0]).toMatchObject({ lang: 'pl-PL' });
  });

  it('says nothing when the browser cannot speak', () => {
    expect(speakText('Cześć!')).toBe(false);
  });
});
