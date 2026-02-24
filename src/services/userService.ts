import { User } from '../models/User.js';
import { IUser } from '../types/index.js';
import { ROLES } from '../constants/index.js';

export class UserService {
    /**
     * Sync Clerk user with local database
     */
    static async syncUser(clerkId: string, email: string, firstName?: string, lastName?: string): Promise<IUser> {
        let user = await User.findOne({ clerkId });

        if (!user) {
            user = await User.create({
                clerkId,
                email,
                firstName,
                lastName,
                role: ROLES.USER, // Default role
            });
            console.log(`[UserService] New user created: ${email}`);
        } else {
            // Update existing user details if they changed
            user.firstName = firstName || user.firstName;
            user.lastName = lastName || user.lastName;
            await user.save();
        }

        return user;
    }

    /**
     * Get user by Clerk ID
     */
    static async getUserByClerkId(clerkId: string): Promise<IUser | null> {
        return await User.findOne({ clerkId });
    }

    /**
     * Update user role (Admin only logic would call this)
     */
    static async updateRole(clerkId: string, role: typeof ROLES[keyof typeof ROLES]): Promise<IUser | null> {
        return await User.findOneAndUpdate({ clerkId }, { role }, { new: true });
    }
}
