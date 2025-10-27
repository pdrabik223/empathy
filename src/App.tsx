
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useEffect, useState, type JSX } from 'react';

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
  const [width, setWidth] = useState(window.innerWidth);
  const [height, setHeight] = useState(window.innerHeight);

  useEffect(() => {
    const handleResize = () => { setWidth(window.innerWidth), setHeight(window.innerHeight) };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);


  function drawTree() {

    let originalPlacement = new Point(0, 0)
    let tree: Tree = new Tree(10, originalPlacement, 30)
    let result: JSX.Element[] = []

    for (let branch of tree.data) {

      result.push(
        <BranchWidget
          height={branch.length}
          width={6}
          angle={branch.angle}
          positionX={height - (height / 7) - branch.placement.x}
          positionY={width / 2 - branch.placement.y} />
      )
      result.push(
        <LeafWidget
          size={15}
          angle={0}
          positionX={(height - (height / 7)) - branch.getNextNodePosition().x}
          positionY={(width / 2) - branch.getNextNodePosition().y} />
      )
    }

    return result
  }

  return <>
    {drawTree()}

    <div style={{ width: '100vw', height: '90vh' }}>

      <Clock />

    </div >
    <div style={{ width: '100vw', height: '10vh', backgroundColor: 'green' }}>
    </div>
  </>
}

import { v4 as uuidv4 } from 'uuid';
import { Point, Translate, Tree } from './tree';

interface BranchWidgetProps {
  width: number
  height: number
  positionX: number
  positionY: number
  angle: number
}

export const BranchWidget: React.FC<BranchWidgetProps> = (props: BranchWidgetProps) => {

  return <div key={uuidv4()} style={{
    top: `${props.positionX - props.height}px`,
    left: `${props.positionY - (props.width / 2)}px`,

    width: `${props.width}px`,
    height: `${props.height}px`,
    position: 'fixed',

    transform: `rotate(${props.angle}deg)`,
    transformOrigin: 'bottom center',
  }}>

    <div style={{
      height: '100%',
      width: '100%',
      backgroundColor: '#944603ff'
    }}>
      <div style={{ height: '100%', width: '50%', backgroundColor: '#ab6d03ff' }} />
    </div></div>

}


interface LeafWidgetProps {
  size: number
  positionX: number
  positionY: number
  angle: number
}

export const LeafWidget: React.FC<LeafWidgetProps> = (props: LeafWidgetProps) => {

  return <div key={uuidv4()} style={{

    top: `${props.positionX - props.size}px`,
    left: `${props.positionY - (props.size / 2)}px`,

    width: `${props.size}px`,
    height: `${props.size}px`,

    position: 'fixed',

    transform: `rotate(${props.angle}deg)`,
    transformOrigin: 'bottom center',
  }}>

    <svg width={`${props.size}px`} height={`${props.size}px`} xmlns="http://www.w3.org/2000/svg" viewBox='0,0,100,100'>
      <polygon points="50,0 100,60 50,100" fill="lightgreen">  </polygon>
      <polygon points="50,0 0,60 50,100" fill="green">  </polygon>
    </svg>

  </div>
}

