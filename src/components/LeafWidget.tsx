import { v4 as uuidv4 } from 'uuid';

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