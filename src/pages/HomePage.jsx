import { Link } from 'react-router-dom';
import ProgressBar from '../components/ProgressBar';
import { ALL_UNITS, LEVELS } from '../data/course';
import CLASSROOM_PHRASES from '../data/classroom';
import ENCOUNTERS from '../data/game';
import RED_HAT_SCENES from '../data/redHat';
import TETRIS_WORDS from '../data/tetris';
import { useProgress } from '../context/ProgressContext';
import { MAX_LIVES } from '../lib/game';
import { countCompletedUnits, isUnitCompleted } from '../lib/progressStore';
import { BASKET_COUNT } from '../lib/tetris';

export default function HomePage() {
  const { progress } = useProgress();
  const nextUnit = ALL_UNITS.find((unit) => !isUnitCompleted(progress, unit.id));
  const started = Object.keys(progress.units).length > 0;

  return (
    <>
      <section className="hero">
        <h1>Learn Polish, step by step</h1>
        <p className="hero__translation hero__translation--title" lang="tl">
          Matuto ng Polish, hakbang-hakbang
        </p>
        <p>
          A free course for English speakers. Two levels, sixteen units — vocabulary with audio,
          clear grammar notes, flashcards and quizzes.
        </p>
        <p className="hero__translation" lang="tl">
          Libreng kurso para sa mga nagsasalita ng Ingles. Dalawang antas, labing-anim na yunit —
          bokabularyo na may audio, malinaw na paliwanag sa gramatika, mga flashcard at pagsusulit.
        </p>
        {nextUnit ? (
          <Link className="button" to={`/unit/${nextUnit.id}`}>
            {started ? 'Continue' : 'Start learning'}: {nextUnit.title}
          </Link>
        ) : (
          <p className="hero__done">Gratulacje! You have completed every unit.</p>
        )}
      </section>

      <div className="card-grid card-grid--levels">
        {LEVELS.map((level) => (
          <Link key={level.id} className="card" to={`/level/${level.id}`}>
            <span className="badge">{level.name}</span>
            <h2>{level.title}</h2>
            <p className="translation translation--title" lang="tl">
              {level.titleTl}
            </p>
            <p>{level.description}</p>
            <p className="translation" lang="tl">
              {level.descriptionTl}
            </p>
            <ProgressBar
              value={countCompletedUnits(progress, level.units)}
              max={level.units.length}
              label={`${level.name} units completed`}
            />
          </Link>
        ))}
        <Link className="card" to="/game">
          <span className="badge">Game</span>
          <h2>The way home</h2>
          <p className="translation translation--title" lang="tl">
            Ang daan pauwi
          </p>
          <p>
            Help a small boy get home: meet angry men, a dragon and fire, and choose the right
            Polish answer to get past each obstacle.
          </p>
          <p className="translation" lang="tl">
            Tulungan ang isang batang lalaki na makauwi: harapin ang mga galit na lalaki, isang
            dragon at apoy, at piliin ang tamang sagot sa Polish para malampasan ang bawat balakid.
          </p>
          <span className="card__status">
            {ENCOUNTERS.length} obstacles · {MAX_LIVES} lives
          </span>
        </Link>
        <Link className="card" to="/tetris">
          <span className="badge">Game</span>
          <h2>Guess the word</h2>
          <p className="translation translation--title" lang="tl">
            Hulaan ang salita
          </p>
          <p>
            Every falling block has a Polish word on it: steer it into the basket titled with the
            right translation. Wrong baskets fill up — do not let one overflow.
          </p>
          <p className="translation" lang="tl">
            May salitang Polish ang bawat bumabagsak na bloke: ihulog ito sa basket na may tamang
            salin. Napupuno ang mga maling basket — huwag hayaang umapaw ang isa.
          </p>
          <span className="card__status">
            {TETRIS_WORDS.length} words · {BASKET_COUNT} baskets
          </span>
        </Link>
        <Link className="card" to="/red-hat">
          <span className="badge">Game</span>
          <h2>Red Hat</h2>
          <p className="translation translation--title" lang="tl">
            Pulang Talukbong
          </p>
          <p>
            Watch Little Red Riding Hood walk to her grandmother and meet the wolf: every scene is
            told and read aloud in simple Polish.
          </p>
          <p className="translation" lang="tl">
            Panoorin si Pulang Talukbong habang naglalakad papunta sa kanyang lola at nakakasalubong
            ang lobo: bawat eksena ay isinasalaysay at binabasa nang malakas sa simpleng Polish.
          </p>
          <span className="card__status">{RED_HAT_SCENES.length} scenes · just watch</span>
        </Link>
        <Link className="card" to="/classroom">
          <span className="badge">Game</span>
          <h2>Classroom</h2>
          <p className="translation translation--title" lang="tl">
            Silid-aralan
          </p>
          <p>
            Sit in a Polish lesson: the teacher writes short phrases on the board and reads each one
            aloud, first in Polish and then in English.
          </p>
          <p className="translation" lang="tl">
            Umupo sa isang aralin sa Polish: isinusulat ng guro ang maiikling parirala sa pisara at
            binabasa nang malakas ang bawat isa, una sa Polish at pagkatapos sa Ingles.
          </p>
          <span className="card__status">{CLASSROOM_PHRASES.length} phrases · just listen</span>
        </Link>
      </div>
    </>
  );
}
