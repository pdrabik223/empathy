
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useEffect, useState } from 'react';

function App() {


  return <Router>
    <Routes>
      {/* <Route path="*" element={<LandingPage />} /> */}
      <Route path="*" element={<MainPage />} />
    </Routes>
  </Router>


}

export default App


export const LandingPage = () => {

  return <div>Witaj, </div>

}

const Clock = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{
      fontSize: '4rem',
      fontWeight: 'bold',
      color: 'white',
      textAlign: 'center',
      padding: '2rem'
    }}>
      {time.toLocaleTimeString()}
    </div>
  );
};

export const MainPage = () => {
  return <>
    <div style={{ width: '100vw', height: '90vh' }}>
      <SVG height={100} width={100} positionX={80} positionY={50} />
    </div>
    <div style={{ width: '100vw', height: '10vh', backgroundColor: 'green' }}>
    </div>
  </>
}

import { v4 as uuidv4 } from 'uuid';

interface SVGProps {
  width: number
  height: number
  positionX: number
  positionY: number
}

export const SVG: React.FC<SVGProps> = (props: SVGProps) => {


  return <div key={uuidv4()} style={{ left: `${props.positionY}%`, top: `${props.positionX}%`, margin: 'auto', position: 'fixed' }}>
    <svg width={`${props.width}%`} height={`${props.height}%`} viewBox={`0 0 100 100`}>
      <polygon points="40,0 30,0 40,100 80,100" fill="#682f00ff" />
    </svg>
  </div>


}

