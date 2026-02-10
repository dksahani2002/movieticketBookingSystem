import { UserModel } from "../dbmodel/UserModel";
import { User } from "../../domain/User";
import { UserRepository } from "../../ports/UserRepository";

export class UserMongoRepository implements UserRepository {
    async save(user: User): Promise<void> {
        await UserModel.create({
            _id: user.getId(),
            name: user.getName(),
            email: user.getEmail(),
            createdAt: user.getCreatedAt()
        });
    }

    async findById(userId: string): Promise<User | null> {
        const userDoc = await UserModel.findById( userId);
        if (!userDoc) {
            return null;
        }
        return new User(
                    String(userDoc._id),
                    userDoc.name, 
                    userDoc.email, 
                    userDoc.createdAt
                );
    }
    async findByEmail(email: string): Promise<User | null> {
        const userDoc = await UserModel.findOne({ email});
        if (!userDoc) {
            return null;
        }
        return new User(
            String(userDoc._id),
            userDoc.name, 
            userDoc.email, 
            userDoc.createdAt
        ); 
    }

     
}