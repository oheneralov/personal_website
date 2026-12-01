import PropTypes from 'prop-types';
import ClassroomTeacher from './ClassroomTeacher';

/**
 * The classroom: a blackboard on the wall showing `children`, and the teacher beside it, who bobs
 * while `speaking`. Only the board is read by screen readers; the rest is decoration.
 */
export default function ClassroomScene({ speaking = false, children }) {
  return (
    <div className="classroom__scene">
      <span className="classroom__clock" aria-hidden="true">
        🕘
      </span>
      <div className="classroom__board" aria-live="polite">
        {children}
      </div>
      <div className="classroom__desk" aria-hidden="true">
        <span className="classroom__books">📚</span>
      </div>
      <div
        className={`classroom__teacher${speaking ? ' classroom__speaking' : ''}`}
        aria-hidden="true"
      >
        <ClassroomTeacher />
      </div>
      <span className="classroom__plant" aria-hidden="true">
        🪴
      </span>
    </div>
  );
}

ClassroomScene.propTypes = {
  speaking: PropTypes.bool,
  children: PropTypes.node.isRequired,
};
