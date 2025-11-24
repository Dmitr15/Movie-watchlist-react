// import React, { useState } from 'react';

// const SearchForm = ({ onSearch }) => {
//     const [query, setQuery] = useState('');

//     const handleInputChange = (event) => {
//         setQuery(event.target.value);
//     };

//     const handleSubmit = (event) => {
//         event.preventDefault();
//         onSearch(query);
//     };

//     return (
//         <form onSubmit={handleSubmit} className="todo__form" data-js-todo-search-task-form>
//             <div className="todo__field field">
//                 <input
//                     className="field__input"
//                     id="search-task"
//                     placeholder="Search movie by name"
//                     type="search"
//                     value={query}
//                     onChange={handleInputChange}
//                     data-js-todo-search-task-input
//                 />
//             </div>
//         </form>
//     );
// };

// export default SearchForm;

import React, { useState, FormEvent } from 'react'

type Props = {
  onSearch: (query: string) => void
}

const SearchForm: React.FC<Props> = ({ onSearch }) => {
  const [query, setQuery] = useState<string>('')

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(event.target.value)
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    onSearch(query)
  }

  return (
    <form onSubmit={handleSubmit} className="todo__form" data-js-todo-search-task-form>
      <div className="todo__field field">
        <input
          className="field__input"
          id="search-task"
          placeholder="Search movie by name"
          type="search"
          value={query}
          onChange={handleInputChange}
          data-js-todo-search-task-input
        />
      </div>
    </form>
  )
}

export default SearchForm