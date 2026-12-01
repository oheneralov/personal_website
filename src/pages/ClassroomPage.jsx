import Classroom from '../components/Classroom';

export default function ClassroomPage() {
  return (
    <>
      <header className="page-header">
        <span className="badge">Game</span>
        <h1>Classroom</h1>
        <p>
          Sit in a Polish lesson — <span lang="pl">lekcja polskiego</span> — and listen to the
          teacher read simple phrases from the board in Polish and in English.
        </p>
      </header>
      <Classroom />
    </>
  );
}
