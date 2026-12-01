import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Classroom from './Classroom';
import CLASSROOM_PHRASES, { TEACHER } from '../data/classroom';

// Short enough that the whole lesson plays within a test.
const PART_MS = 10;
const quickParts = () => PART_MS;
const [FIRST] = CLASSROOM_PHRASES;

afterEach(cleanup);

// Without a voice (`speak` returns nothing) every part goes on after PART_MS.
function renderClassroom({ speak = vi.fn(), pauseMs = 0, phrases = CLASSROOM_PHRASES } = {}) {
  const stop = vi.fn();
  const rendered = render(
    <Classroom
      phrases={phrases}
      durationOf={quickParts}
      pauseMs={pauseMs}
      speak={speak}
      stop={stop}
    />,
  );
  return { ...rendered, user: userEvent.setup(), speak, stop };
}

// A voice that never finishes by itself: the lesson waits on the current part.
function endlessVoice() {
  return vi.fn(() => true);
}

function board(container) {
  return container.querySelector('.classroom__board');
}

describe('Classroom', () => {
  it('shows the lesson title on the board and waits for Start without saying anything', () => {
    const { speak, container } = renderClassroom();

    expect(board(container).textContent).toContain('Lekcja polskiego');
    expect(screen.getByRole('button', { name: 'Start' })).toBeTruthy();
    expect(speak).not.toHaveBeenCalled();
  });

  it('writes the first phrase on the board and voices it in Polish after Start', async () => {
    const { user, speak, container } = renderClassroom({ speak: endlessVoice() });

    await user.click(screen.getByRole('button', { name: 'Start' }));

    expect(board(container).textContent).toContain(FIRST.pl);
    expect(board(container).textContent).not.toContain(FIRST.en);
    expect(speak).toHaveBeenCalledWith(
      FIRST.pl,
      expect.objectContaining({ lang: 'pl-PL', rate: TEACHER.voices.pl.rate }),
    );
    expect(screen.queryByRole('button', { name: 'Start' })).toBeNull();
  });

  it('then writes and voices the English translation under the Polish phrase', async () => {
    let finishSpeech = null;
    const speak = vi.fn((text, { onEnd }) => {
      finishSpeech = onEnd;
      return true;
    });
    const { user, container } = renderClassroom({ speak });

    await user.click(screen.getByRole('button', { name: 'Start' }));
    finishSpeech();

    await waitFor(() => expect(board(container).textContent).toContain(FIRST.en));
    expect(board(container).textContent).toContain(FIRST.pl);
    expect(speak).toHaveBeenLastCalledWith(
      FIRST.en,
      expect.objectContaining({ lang: TEACHER.voices.en.lang }),
    );
  });

  it('waits for the teacher to finish speaking before going on', async () => {
    const { user, speak } = renderClassroom({ speak: endlessVoice() });

    await user.click(screen.getByRole('button', { name: 'Start' }));
    // Far longer than the part's own duration, but its speech has not ended yet.
    await new Promise((resolve) => {
      setTimeout(resolve, PART_MS * 10);
    });

    expect(speak).toHaveBeenCalledOnce();
  });

  it('reads every phrase in Polish and then in English, and can be heard again', async () => {
    // A short lesson keeps the test quick; the order does not depend on the number of phrases.
    const phrases = CLASSROOM_PHRASES.slice(0, 3);
    const { user, speak, container } = renderClassroom({ phrases });

    await user.click(screen.getByRole('button', { name: 'Start' }));
    await waitFor(() => expect(board(container).textContent).toContain('Koniec lekcji!'), {
      timeout: 5000,
    });

    expect(speak.mock.calls.map(([text]) => text)).toEqual(
      phrases.flatMap((phrase) => [phrase.pl, phrase.en]),
    );
    expect(screen.getByText(/You heard all 3 phrases/)).toBeTruthy();

    const callsBefore = speak.mock.calls.length;
    await user.click(screen.getByRole('button', { name: 'Listen again' }));

    expect(speak.mock.calls[callsBefore][0]).toBe(FIRST.pl);
  });

  it('makes the teacher move only while he speaks', async () => {
    const { user, container } = renderClassroom({ speak: endlessVoice() });

    expect(container.querySelector('.classroom__teacher.classroom__speaking')).toBeNull();

    await user.click(screen.getByRole('button', { name: 'Start' }));

    expect(
      container.querySelector('.classroom__teacher.classroom__speaking svg.figure--teacher'),
    ).toBeTruthy();
  });

  it('stops speaking when the page is left', () => {
    const { unmount, stop } = renderClassroom();

    unmount();

    expect(stop).toHaveBeenCalled();
  });
});
