/**
 * 用户注册请求参数
 */
export interface UserRegisterRequest {
  userAccount: string;
  userPassword: string;
  checkPassword: string;
  userRole: string;
}

/**
 * 用户登录请求参数
 */
export interface UserLoginRequest {
  userAccount: string;
  userPassword: string;
}

/**
 * 获取匹配用户请求参数
 */
export interface GetMatchUserRequest {
  matchNum: number;
}

/**
 * 匹配用户列表响应数据
 */
export interface MatchUserList {
  [index: number]: {
    userId: number;
    userName: string;
    userAvatar: string;
    userSkill: string;
    userTag: string[];
    userDescription: string;
    userScore: number;
  };
}

/**
 * 用户信息
 */
export interface UserInfo {
  userId: number;
  username: string;
  userAccount: string;
  avatarUrl: string;
  userSkill: string;
  userTag: string[];
  userDescription: string;
  userScore: number;
  userRole: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * API响应通用格式
 */
export interface ApiResponse<T = any> {
  code: number;
  message: string;
  data: T;
}
