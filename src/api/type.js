// API响应基础类型
export interface ApiResponse<T = any> {
    code: number;
    message: string;
    data: T;
    success?: boolean;
}

// 用户相关类型

export interface UserRegisterRequest {
    userAccount: string;
    userPassword: string;
    checkPassword: string;
    userRole: string;
}

export interface UserLoginRequest {
    userAccount: string;
    userPassword: string;
}

export interface UserInfo {
    id: number;
    userAccount: string;
    userRole: string;
    userName?: string;
    avatarUrl?: string;
    userProfile?: string;
    createdAt?: string;
    updatedAt?: string;
}

export interface GetMatchUserRequest {
    matchNum: number;
}

export interface MatchUser {
    id: number;
    userAccount: string;
    userRole: string;
    userName?: string;
    userAvatar?: string;
}

export interface MatchUserList {
    users: MatchUser[];
}

// 团队相关类型
export interface TeamInfo {
    id: number;
    teamName: string;
    teamDescription: string;
    teamAvatar?: string;
    createdAt?: string;
    updatedAt?: string;
}

export interface GetTeamListRequest {
    pageNum?: number;
    pageSize?: number;
    teamName?: string;
}

export interface TeamListResponse {
    teams: TeamInfo[];
    total: number;
}

// AI相关类型
export interface AiAskRequest {
    question: string;
}

export interface AiAskResponse {
    answer: string;
}

export interface AiStreamRequest {
    question: string;
}

export interface AiStreamResponse {
    answer: string;
}