// import React from 'react';
// import moonIcon from '../assets/icons8-moon-symbol-30.png';
// const ThemeToggle = () => {
//     const [theme, setTheme] = React.useState(localStorage.getItem('theme') || 'light');

//     const toggleTheme = () => {
//         const newTheme = theme === 'light' ? 'dark' : 'light';
//         setTheme(newTheme);
//         localStorage.setItem('theme', newTheme);
//         document.body.setAttribute('data-theme', newTheme);
//     };

//     React.useEffect(() => {
//         document.body.setAttribute('data-theme', theme);
//     }, [theme]);

//     return (
//         <div className="darkMode-row">
//             <button className='change' onClick={toggleTheme}>
//                 <img src={moonIcon} alt="Change theme" />
//             </button>
//         </div>
//     );
// };

// export default ThemeToggle;

import React from 'react'
import moonIcon from '../assets/icons8-moon-symbol-30.png'

const ThemeToggle: React.FC = () => {
  const [theme, setTheme] = React.useState<string>(localStorage.getItem('theme') || 'light')

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
    localStorage.setItem('theme', newTheme)
    document.body.setAttribute('data-theme', newTheme)
  }

  React.useEffect(() => {
    document.body.setAttribute('data-theme', theme)
  }, [theme])

  return (
    <div className="darkMode-row">
      <button className="change" onClick={toggleTheme} aria-label="Toggle theme">
        <img src={moonIcon} alt="Change theme" />
      </button>
    </div>
  )
}

export default ThemeToggle