
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useEffect, useRef, useState, type JSX } from 'react';
import { BranchWidget } from './components/BranchWidget';
import { LeafWidget } from './components/LeafWidget';
import { Tree } from './tree';
import React from 'react';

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
  const [screenSize, setScreenSize] = useState<[number, number]>([window.innerHeight, window.innerWidth]);

  useEffect(() => {
    const handleResize = () => { setScreenSize([window.innerHeight, window.innerWidth]) };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);


  const [mousePosition, setMousePosition] = useState<[number, number] | undefined>(undefined);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => { setMousePosition([event.clientX, event.clientY]) };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  function drawTree() {

    const angle = mousePosition != undefined ? (mousePosition[0] / screenSize[0]) * 180 : 20
    let tree: Tree = new Tree(5, angle)
    let result: JSX.Element[] = []

    const branchLength = 90
    const xOffset = screenSize[0] - (screenSize[0] / 7)
    const yOffset = screenSize[1] / 2

    for (let branch of tree.data) {

      result.push(
        <BranchWidget
          height={branch.length * branchLength}
          width={6}
          angle={branch.angle}
          positionX={xOffset - branch.placement.x * branchLength}
          positionY={yOffset - branch.placement.y * branchLength} />
      )
      result.push(
        <LeafWidget
          size={15}
          angle={branch.angle}
          positionX={xOffset - branch.getNextNodePosition().x * branchLength}
          positionY={yOffset - branch.getNextNodePosition().y * branchLength} />
      )
    }

    return result
  }

  return <>
    {drawTree()}

    <div style={{ width: '100vw', height: '90vh' }}>
      <Clock />
      <SimpleCanvasExample />
    </div >
    <div style={{ width: '100vw', height: '10vh', backgroundColor: 'green' }}>
    </div>
  </>
}



const SimpleCanvasExample: React.FC<{ }> = () => {
  let canvasRef = useRef<HTMLCanvasElement | null>(null);
  // let canvasCtxRef = React.useRef<CanvasRenderingContext2D | null>(null);
  const [context, setContext] = useState<CanvasRenderingContext2D | null>(null);
  

  const draw = (frameCount: number) => {
    if (context == null) return
    context.clearRect(0, 0, context.canvas.width, context.canvas.height);
    context.fillStyle = "#000000";
    context.beginPath();
    context.arc(50, 100, 20 * Math.sin(frameCount * 0.05) ** 2, 0, 2 * Math.PI);
    context.fill();
  };

  useEffect(() => {
    // Initialize
    if (canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      setContext(ctx);
    }
  }, []);

  useEffect(() => {
    let frameCount = 0;
    let animationFrameId: number;

    // Check if null context has been replaced on component mount
    if (context) {
      //Our draw came here
      const render = () => {
        frameCount++;
        draw(frameCount);
        animationFrameId = window.requestAnimationFrame(render);
      };
      render();
    }
    return () => {
      window.cancelAnimationFrame(animationFrameId);
    };
  }, [draw, context]);


  return <canvas ref={canvasRef}></canvas>;
};