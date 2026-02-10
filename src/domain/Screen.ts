export class Screen{
    constructor(
        private readonly screenId: string,  
        private name: string,  
        private readonly totalRows: number,  
        private readonly totalColumns: number
        ) {
            if(!screenId){
                throw new Error("Screen ID cannot be empty");
            }
            if(totalRows <=0 || totalColumns<=0){
                throw new Error("Total rows and columns must be positive numbers");
            }
        }
    getId(): string {
        return this.screenId;
    }
    getName(): string {
        return this.name;
    }
    getTotalRows(): number {
        return this.totalRows;
    }
    getTotalColumns(): number {
        return this.totalColumns;
    }
    getCapacity(): number {
        return this.totalRows * this.totalColumns;
    }
}