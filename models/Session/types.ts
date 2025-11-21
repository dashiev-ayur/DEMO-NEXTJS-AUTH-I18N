export interface LoginResponse {
  accessToken: string;
  user: {
    id: number;
    login: string;
    name: string;
    email: string;
  };
}
export interface LogoutResponse {
  message: string;
}
  