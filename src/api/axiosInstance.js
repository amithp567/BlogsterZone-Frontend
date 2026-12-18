import axios from "axios";

const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    timeout: 15000,
});

const isAuthRequest = (url = "") => {
    return [
        "auth/login/",
        "auth/register/",
        "token/refresh/",
    ].some(path => url.includes(path));
};

axiosInstance.interceptors.request.use(
    (config) => {
        if (!isAuthRequest(config.url)) {
            const accessToken = localStorage.getItem("access");

            if (accessToken) {
                config.headers.Authorization = `Bearer ${accessToken}`;
            } else {
                delete config.headers.Authorization;
            }
        } else {
            delete config.headers.Authorization;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
    failedQueue.forEach(({ resolve, reject }) => {
        if (error) {
            reject(error);
        } else {
            resolve(token);
        }
    });

    failedQueue = [];
};

const clearAuthData = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    localStorage.removeItem("username");
    localStorage.removeItem("profile_photo");
};

axiosInstance.interceptors.response.use(
    response => response,

    async error => {
        const originalRequest = error.config;

        if (!originalRequest) {
            return Promise.reject(error);
        }

        if (
            error.response?.status !== 401 ||
            originalRequest._retry ||
            isAuthRequest(originalRequest.url)
        ) {
            return Promise.reject(error);
        }

        const refreshToken = localStorage.getItem("refresh");

        if (!refreshToken) {
            clearAuthData();
            return Promise.reject(error);
        }

        if (isRefreshing) {
            return new Promise((resolve, reject) => {
                failedQueue.push({ resolve, reject });
            })
                .then(token => {
                    originalRequest.headers.Authorization = `Bearer ${token}`;
                    return axiosInstance(originalRequest);
                })
                .catch(err => Promise.reject(err));
        }

        originalRequest._retry = true;
        isRefreshing = true;

        try {
            const response = await axios.post(
                `${import.meta.env.VITE_API_BASE_URL}/token/refresh/`,
                { refresh: refreshToken },
                { timeout: 15000 }
            );

            const newAccessToken =
                response.data.access ||
                response.data.data?.access;

            if (!newAccessToken) {
                throw new Error("Access token missing from refresh response");
            }

            localStorage.setItem("access", newAccessToken);

            axiosInstance.defaults.headers.common.Authorization =
                `Bearer ${newAccessToken}`;

            processQueue(null, newAccessToken);

            originalRequest.headers.Authorization =
                `Bearer ${newAccessToken}`;

            return axiosInstance(originalRequest);

        } catch (refreshError) {
            processQueue(refreshError, null);
            clearAuthData();

            window.location.href = "/login";

            return Promise.reject(refreshError);

        } finally {
            isRefreshing = false;
        }
    }
);

export default axiosInstance;