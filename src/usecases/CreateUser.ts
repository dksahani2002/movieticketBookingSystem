import { UserRepository } from "../ports/UserRepository";
import { User } from "../domain/User";

export class CreateUser {
    private userRepository: UserRepository;

    constructor(userRepository: UserRepository) {
        this.userRepository = userRepository;
    }

    async execute(name: string, email: string): Promise<User> { 
    const userId = `user-${Date.now()}`;
        const createdAt = new Date();
        try{
            const existingUser = await this.userRepository.findByEmail(email);
            if (existingUser) {
                throw new Error("User with this email already exists");
            }
            const user = new User(userId, name, email, createdAt);
            await this.userRepository.save(user);
            return user;
        }catch(err){
            throw err;  
        }
    }
}