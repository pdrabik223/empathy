import { v4 as uuidv4 } from 'uuid';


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


