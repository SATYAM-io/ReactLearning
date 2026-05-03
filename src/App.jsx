import { useState } from "react";

const app = () => {
  const [darkMode, setDarkMode] = useState(false);



  function onToggleTheme() {
    setDarkMode(!darkMode);
    console.log(darkMode);
    
    
  }

  return (
    <div style={{
        height: '100vh',
        backgroundColor: darkMode ? 'black' : 'white',
        color: darkMode ? 'white' : 'black',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
      }}>
      <h1> Mode {darkMode ? 'Dark' : 'Light'}</h1>
      <button onClick={onToggleTheme}>Toggle Theme</button>
    </div>
  )
}

export default app;














// import H1 from "./H1";

// function App() {
//   return (
//     <div>
//       <H1 title = 'heading-1'  description = 'hellu'/>
//       <H1 title = 'heading-2'/>
//       <H1 title = 'heading-3'/>

//     </div>
//   );
// }

// export default App;
