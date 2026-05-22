import { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Theory } from './pages/Theory';
import { Diagrams } from './pages/Diagrams';
import { Calculator } from './pages/Calculator';
import { SolvedExamples } from './pages/SolvedExamples';

function App() {
  const [activePage, setActivePage] = useState('home');

  useEffect(() => {
    switch (activePage) {
      case 'home':
        document.title = 'Home | Impact of Jet on Vanes';
        break;
      case 'theory':
        document.title = 'Theory | Impact of Jet on Vanes';
        break;
      case 'diagrams':
        document.title = 'Diagrams & Flow Visualisation | Impact of Jet on Vanes';
        break;
      case 'calculator':
        document.title = 'Formula Calculator & Question Solver | Impact of Jet on Vanes';
        break;
      case 'solved-examples':
        document.title = 'Worked Numerical Examples | Impact of Jet on Vanes';
        break;
      default:
        document.title = 'Impact of Jet on Vanes';
    }
  }, [activePage]);

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <Home onNavigate={setActivePage} />;
      case 'theory':
        return <Theory />;
      case 'diagrams':
        return <Diagrams />;
      case 'calculator':
        return <Calculator />;
      case 'solved-examples':
        return <SolvedExamples />;
      default:
        return <Home onNavigate={setActivePage} />;
    }
  };

  return (
    <Layout activePage={activePage} onNavigate={setActivePage}>
      {renderPage()}
    </Layout>
  );
}

export default App;
