import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import ClassroomScene from './ClassroomScene';
import SpeakButton from './SpeakButton';
import CLASSROOM_PHRASES, { TEACHER } from '../data/classroom';
import {
  LESSON_STATUS,
  PART,
  PAUSE_AFTER_SPEECH_MS,
  SPEECH_TIMEOUT_MS,
  createLesson,
  currentPhrase,
  currentText,
  nextPart,
  partDuration,
  startLesson,
} from '../lib/classroom';
import { speakText, stopSpeaking } from '../lib/speech';

const PHRASES_PROP = PropTypes.arrayOf(
  PropTypes.shape({
    pl: PropTypes.string.isRequired,
    en: PropTypes.string.isRequired,
  }),
);

const LESSON_SHAPE = PropTypes.shape({
  status: PropTypes.oneOf(Object.values(LESSON_STATUS)).isRequired,
  step: PropTypes.number.isRequired,
  part: PropTypes.oneOf(Object.values(PART)).isRequired,
  phrases: PHRASES_PROP.isRequired,
});

/** What is written on the board: a title, the current phrase (and its translation) or the end. */
function Board({ lesson }) {
  const { status, step, part, phrases } = lesson;

  if (status === LESSON_STATUS.READY) {
    return (
      <>
        <p className="classroom__board-pl" lang="pl">
          Lekcja polskiego
        </p>
        <p className="classroom__board-en">Polish lesson</p>
      </>
    );
  }
  if (status === LESSON_STATUS.FINISHED) {
    return (
      <>
        <p className="classroom__board-pl" lang="pl">
          Koniec lekcji!
        </p>
        <p className="classroom__board-en">The lesson is over!</p>
      </>
    );
  }
  const phrase = currentPhrase(lesson);
  return (
    <>
      <p className="classroom__board-number">
        {step + 1} / {phrases.length}
      </p>
      <p className="classroom__board-pl" lang="pl">
        {phrase.pl}
      </p>
      {part === PART.ENGLISH && <p className="classroom__board-en">{phrase.en}</p>}
    </>
  );
}

Board.propTypes = {
  lesson: LESSON_SHAPE.isRequired,
};

/**
 * Plays a Polish lesson: after Start, every phrase is written on the board and the teacher reads
 * it aloud in Polish; then its English translation appears and he reads that too. The lesson goes
 * on by itself once each part has been read. The learner only listens.
 */
export default function Classroom({
  phrases = CLASSROOM_PHRASES,
  durationOf = partDuration,
  pauseMs = PAUSE_AFTER_SPEECH_MS,
  speak = speakText,
  stop = stopSpeaking,
}) {
  const [lesson, setLesson] = useState(() => createLesson(phrases));
  const { status, part } = lesson;
  const playing = status === LESSON_STATUS.PLAYING;

  // Runs once per part: every step of the lesson is a new state object.
  useEffect(() => {
    if (lesson.status !== LESSON_STATUS.PLAYING) {
      return undefined;
    }
    let active = true;
    let timer = null;
    const goOnAfter = (ms) => {
      clearTimeout(timer);
      timer = setTimeout(() => setLesson(nextPart), ms);
    };
    const text = currentText(lesson);
    // The next part starts only when this one has been read to the end; starting it earlier would
    // cut this one off. A speech cancelled because the lesson moved on does not count.
    const spoken = speak(text, {
      ...TEACHER.voices[lesson.part],
      onEnd: () => active && goOnAfter(pauseMs),
    });
    // Without a voice the part stays for its duration; with one, this is the fallback in case the
    // browser never reports the end of the speech.
    goOnAfter(spoken ? durationOf(text) + SPEECH_TIMEOUT_MS : durationOf(text));
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [lesson, speak, durationOf, pauseMs]);

  // Leaving the page silences the teacher.
  useEffect(() => stop, [stop]);

  return (
    <section className="classroom">
      <ClassroomScene speaking={playing}>
        <Board lesson={lesson} />
      </ClassroomScene>

      {status === LESSON_STATUS.READY && (
        <div className="classroom__intro">
          <p>
            Take a seat: the teacher writes short Polish phrases on the board, reads each one aloud
            and then says what it means in English. Turn on your sound to hear him.
          </p>
          <button type="button" className="button" onClick={() => setLesson(startLesson)}>
            Start
          </button>
        </div>
      )}

      {playing && (
        <div className="classroom__caption">
          <p className="classroom__speaker">
            <span lang="pl">{TEACHER.pl}</span>{' '}
            <span className="classroom__speaker-en">
              {TEACHER.en} · {part === PART.POLISH ? 'in Polish' : 'in English'}
            </span>
          </p>
          <SpeakButton text={currentPhrase(lesson).pl} />
        </div>
      )}

      {status === LESSON_STATUS.FINISHED && (
        <div className="feedback feedback--correct">
          <p>
            <strong lang="pl">Brawo!</strong> You heard all {phrases.length} phrases of the lesson.
          </p>
          <button type="button" className="button" onClick={() => setLesson(startLesson)}>
            Listen again
          </button>
        </div>
      )}
    </section>
  );
}

Classroom.propTypes = {
  phrases: PHRASES_PROP,
  durationOf: PropTypes.func,
  pauseMs: PropTypes.number,
  speak: PropTypes.func,
  stop: PropTypes.func,
};
