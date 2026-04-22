export interface User{
    id: number;
    username: string;
    email: string;
    bio?: string;
    profileImageUrl? : string;
    followersCount: number;
    followingCount: number;
    createdAt: Date;
}