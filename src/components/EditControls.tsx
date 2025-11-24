// import React from 'react';

// const EditControls = ({ onSave, onCancel }) => {
//     return (
//         <div className="todo-item__edit-actions">
//             <button className="todo-item__save-button button button--small" type="button" onClick={onSave}>
//                 Save
//             </button>
//             <button className="todo-item__cancel-button button button--small button--secondary" type="button" onClick={onCancel}>
//                 Cancel
//             </button>
//         </div>
//     );
// };

// export default EditControls;

import React from 'react'

type Props = {
  onSave: () => void
  onCancel: () => void
}

const EditControls: React.FC<Props> = ({ onSave, onCancel }) => {
  return (
    <div className="todo-item__edit-actions">
      <button className="todo-item__save-button button button--small" type="button" onClick={onSave}>
        Save
      </button>
      <button className="todo-item__cancel-button button button--small button--secondary" type="button" onClick={onCancel}>
        Cancel
      </button>
    </div>
  )
}

export default EditControls