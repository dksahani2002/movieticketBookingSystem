export class Seat {
    constructor(
        private readonly seatId: string,
        private readonly screenId: string,
        private readonly label: string,
        private readonly row: number,
        private readonly column: number,
        
    ) {
        if (!seatId) {
            throw new Error("Seat ID cannot be empty");
        }
        if (row<0) {
            throw new Error("Row cannot be negative");
        }
        if (column < 0) {
            throw new Error("Seat column must be a positive integer");
        }
    }

    getSeatId(): string {
        return this.seatId;
    }
    getScreenId(): string {
        return this.screenId;
    }
    getRow(): number {
        return this.row;
    }

    getColumn(): number {
        return this.column;
    }

    getLabel(): string {
         return this.label;
    }
}