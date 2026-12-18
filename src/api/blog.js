import axiosInstance from "./axiosInstance";



export const getBlogs = async (params = {}) => {
    const response = await axiosInstance.get("/blogs/", { params });

    return response.data;
};


export const createBlog = async (formData) => {
    const response = await axiosInstance.post("/blogs/", formData);
    return response.data;
};


export const getBlogDetail = async (blogId) => {
    const response = await axiosInstance.get(`/blogs/${blogId}/`);
    return response.data;
};


export const getMyBlogs = async () => {
    const response = await axiosInstance.get("/blogs/my/");
    return response.data;
};


export const deleteBlog = async (blogId) => {
    const response = await axiosInstance.delete(`/blogs/${blogId}/`);
    return response.data;
};


export const updateBlogPublish = async (blogId, publish) => {
    const response = await axiosInstance.patch(`/blogs/${blogId}/`, {
        publish,
    });
    return response.data;
};

export const updateBlog = async (blogId, formData) => {
    const response = await axiosInstance.patch(
        `/blogs/${blogId}/`,
        formData
    );
    return response.data;
};