import axiosInstance from "./axiosInstance";



export const registerUser = async (userData) => {
    const response = await axiosInstance.post("auth/register/", userData);
    return response.data;
};


export const loginUser = async (credentials) => {
    const response = await axiosInstance.post("auth/login/", credentials);
    return response.data;
};


export const googleLoginUser = async (credential) => {
    const response = await axiosInstance.post("auth/google/", {
        credential: credential,
    });

    return response.data;
};


export const logoutUser = async (data) => {
    const response = await axiosInstance.post(
        'auth/logout/',
        data
    );

    return response.data;
};