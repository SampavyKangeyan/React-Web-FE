import api from "./api";

export interface RegisterPayload {
    firstName: string;
    lastName: string;
    email: string;
    gender: string;
    // password: string;
}
export interface RegisterResponse {
    message: string;
    userId?: number;
} 

export const registerUser = (data: RegisterPayload) =>
    api.post<RegisterResponse>("/users/register", data);