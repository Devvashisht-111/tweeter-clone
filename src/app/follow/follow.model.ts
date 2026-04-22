export interface FollowUser{
    id: number;
    username: string;
    displayName: string;
    profileImageUrl?: string;
    bio?: string;
    isFollowing: boolean;
}