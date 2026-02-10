export class User{
    constructor(private readonly userId: string,private name: string,private email :string,private readonly createdAt:Date){
        if(!userId){
            throw new Error("User ID cannot be empty");
        }
        if(!email || !email.includes("@")){
            throw new Error("Invalid email address");
        }
        if(!createdAt){
            throw new Error("Creation date is required");
        }
    }
    getId(): string{
        return this.userId;
    }
    getName(): string{
        return this.name;
    }
    getEmail(): string{
        return this.email;
    }
    getCreatedAt(): Date{
        return this.createdAt;
    }

    changeEmail(newEmail: string): void{
        if(!newEmail || !newEmail.includes("@")){
            throw new Error("Invalid email address");
        }
        this.email = newEmail;
    }   
    changeName(newName: string): void{
        if(!newName){
            throw new Error("Name cannot be empty");
        }
        this.name = newName;
    }

}