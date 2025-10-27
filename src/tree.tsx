
export const degreesToRadians = (degrees: number): number => {
    return degrees * (Math.PI / 180);
};

export const radiansToDegrees = (radians: number): number => {
    return (180 * radians) / Math.PI

};

export const Translate = (point: Point, angle: number, length: number) => {


    let radians = degreesToRadians(angle % 360)

    return new Point(
        point.x + length * Math.cos(radians),
        point.y - length * Math.sin(radians))
}


export class Point {
    public x: number
    public y: number

    constructor(x: number, y: number) {
        this.x = x
        this.y = y
    }
}
export class Leaf {
    public angle: number;
    public placement: Point;
    constructor(angle: number, placement: Point) {
        this.angle = angle
        this.placement = placement
    }
}
export class Branch {

    public availableAngleRange: [number, number] = [-60, 60]

    public length: number;
    public angle: number;
    public placement: Point;

    constructor(length: number, angle: number, placement: Point) {
        this.length = length
        this.angle = angle
        this.placement = placement
    }

    getNextNodePosition() {
        return Translate(this.placement, this.angle, this.length)
    }
}


export class Tree {
    public noRecursion: number;
    public angleDiff: number = 20;
    public data: Branch[] = [];
    public originalPosition: Point

    constructor(noRecursion: number, originalPosition: Point, branch_length: number) {
        this.noRecursion = noRecursion
        this.originalPosition = originalPosition
        this.data.push(new Branch(branch_length, 0, this.originalPosition));

        this.reQuFunc(this.data[this.data.length - 1], 4);
    }

    reQuFunc(startingBranch: Branch, reQuDepth: number) {
        if (reQuDepth == 0) return
        // from every branch we split into 2 shorter ones
        this.data.push(new Branch(startingBranch.length, startingBranch.angle - this.angleDiff, startingBranch.getNextNodePosition()))
        this.reQuFunc(this.data[this.data.length - 1], reQuDepth - 1);

        this.data.push(new Branch(startingBranch.length, startingBranch.angle + this.angleDiff, startingBranch.getNextNodePosition()))
        this.reQuFunc(this.data[this.data.length - 1], reQuDepth - 1);

    }
} 