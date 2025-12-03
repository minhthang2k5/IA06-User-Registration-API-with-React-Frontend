import { Model } from 'mongoose';
import { CreateUserDto } from './dto/create-user.dto';
import { UserDocument } from './schemas/user.schema';
export declare class UserService {
    private readonly userModel;
    private readonly logger;
    constructor(userModel: Model<UserDocument>);
    register(createUserDto: CreateUserDto): Promise<{
        id: any;
        email: string;
        createdAt: Date;
    }>;
}
