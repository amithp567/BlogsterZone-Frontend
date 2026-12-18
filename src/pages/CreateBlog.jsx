
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ImagePlus, X, PenLine } from "lucide-react";
import { toast } from "react-toastify";
import { createBlog } from "../api/blog";
import { ErrorCatcher } from "../components/ErrorCatcher";

const categories = [
    "TECHNOLOGY",
    "EDUCATION",
    "BUSINESS",
    "LIFESTYLE",
    "TRAVEL",
    "FOOD",
    "HEALTH",
    "SPORTS",
    "SCIENCE",
    "ENTERTAINMENT",
    "PERSONAL",
    "OTHER",
];

const CreateBlog = () => {
    const navigate = useNavigate();

    const [submitting, setSubmitting] = useState(false);
    const [preview, setPreview] = useState(null);

    const [formData, setFormData] = useState({
        title: "",
        content: "",
        thumbnail: null,
        publish: false,
        visibility: "PUBLIC",
        category: "",
    });

    const handleChange = (e) => {
        const { name, value, type, checked, files } = e.target;

        if (name === "thumbnail") {
            const file = files[0];

            if (file) {
                setFormData((prev) => ({
                    ...prev,
                    thumbnail: file,
                }));

                setPreview(URL.createObjectURL(file));
            }

            return;
        }

        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    const removeThumbnail = () => {
        if (preview) {
            URL.revokeObjectURL(preview);
        }

        setPreview(null);

        setFormData((prev) => ({
            ...prev,
            thumbnail: null,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const payload = new FormData();

        payload.append("title", formData.title.trim());
        payload.append("content", formData.content);
        payload.append("publish", formData.publish);
        payload.append("visibility", formData.visibility);
        payload.append("category", formData.category);

        if (formData.thumbnail) {
            payload.append("thumbnail", formData.thumbnail);
        }

        try {
            setSubmitting(true);

            const response = await createBlog(payload);
            const data = response.data 

            toast.success(response.message || "Blog created successfully!");

            navigate(`/blogs/${data.id}`, {replace:true});

        } catch (error) {
            toast.error(ErrorCatcher(error));
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 py-10 px-4">

            <div className="max-w-3xl mx-auto">

                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-slate-800">
                        Create a Blog
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        Share your thoughts, experiences, and ideas with the community.
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="bg-white border border-slate-200 rounded-xl p-6 md:p-8 space-y-6"
                >

                    {/* Title */}
                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                            Blog Title
                        </label>

                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="Enter your blog title"
                            required
                            maxLength={255}
                            className="w-full px-4 py-3 border border-slate-200 rounded-lg text-sm outline-none focus:border-blue-500 transition"
                        />
                    </div>

                    {/* Content */}
                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                            Content
                        </label>

                        <textarea
                            name="content"
                            value={formData.content}
                            onChange={handleChange}
                            placeholder="Write your blog content here..."
                            required
                            rows={12}
                            className="w-full px-4 py-3 border border-slate-200 rounded-lg text-sm 
                            outline-none focus:border-blue-500 transition resize-y"
                        />

                        <p className="text-xs text-slate-400 mt-2">
                            Write your thoughts in detail.
                        </p>
                    </div>

                    {/* Thumbnail */}
                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                            Thumbnail Image
                        </label>

                        {preview ? (
                            <div className="relative w-full h-56 rounded-lg overflow-hidden border border-slate-200">
                                <img
                                    src={preview}
                                    alt="Thumbnail preview"
                                    className="w-full h-full object-cover"
                                />

                                <button
                                    type="button"
                                    onClick={removeThumbnail}
                                    className="absolute top-3 right-3 p-2 rounded-full bg-white shadow hover:bg-slate-100"
                                    aria-label="Remove thumbnail"
                                >
                                    <X size={18} />
                                </button>
                            </div>
                        ) : (
                            <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed 
                            border-slate-300 rounded-lg cursor-pointer hover:border-blue-400 hover:bg-slate-50 transition">
                                <ImagePlus
                                    size={35}
                                    className="text-slate-400 mb-3"
                                />

                                <span className="text-sm font-medium text-slate-600">
                                    Click to upload thumbnail
                                </span>

                                <span className="text-xs text-slate-400 mt-2">
                                    PNG, JPG or WEBP
                                </span>

                                <input
                                    type="file"
                                    name="thumbnail"
                                    accept="image/png,image/jpeg,image/webp"
                                    onChange={handleChange}
                                    className="hidden"
                                />
                            </label>
                        )}
                    </div>

                    {/* Category */}
                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                            Category
                        </label>

                        <select
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            className="w-full px-4 py-3 border border-slate-200 rounded-lg text-sm text-slate-600 
                            outline-none focus:border-blue-500 bg-white"
                        >
                            <option value="">Select category</option>

                            {categories.map((category) => (
                                <option key={category} value={category}>
                                    {category.charAt(0) + category.slice(1).toLowerCase()}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Visibility */}
                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                            Visibility
                        </label>

                        <select
                            name="visibility"
                            value={formData.visibility}
                            onChange={handleChange}
                            className="w-full px-4 py-3 border border-slate-200 rounded-lg text-sm text-slate-600 
                            outline-none focus:border-blue-500 bg-white"
                        >
                            <option value="PUBLIC">Public</option>
                            <option value="PRIVATE">Private</option>
                        </select>

                        <p className="text-xs text-slate-400 mt-2">
                            Choose who can view your blog.
                        </p>
                    </div>

                    {/* Publish */}
                    <div className="flex items-start gap-3 p-4 bg-slate-50 border border-slate-200 rounded-lg">
                        <input
                            type="checkbox"
                            id="publish"
                            name="publish"
                            checked={formData.publish}
                            onChange={handleChange}
                            className="mt-1 w-4 h-4 accent-blue-600"
                        />

                        <div>
                            <label
                                htmlFor="publish"
                                className="text-sm font-semibold text-slate-700 cursor-pointer"
                            >
                                Publish immediately
                            </label>

                            <p className="text-xs text-slate-500 mt-1">
                                If unchecked, your blog will be saved as a draft.
                            </p>
                        </div>
                    </div>

                    {/* Submit */}
                    <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4 border-t border-slate-100">

                        <button
                            type="button"
                            onClick={() => navigate(-1)}
                            disabled={submitting}
                            className="px-6 py-3 rounded-lg border border-slate-200 text-sm font-semibold text-slate-600 
                            hover:bg-slate-50 transition disabled:opacity-50"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={submitting}
                            className="px-7 py-3 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 
                            transition disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            {submitting ? "Creating Blog..." : "Create Blog"}
                        </button>

                    </div>

                </form>
            </div>
        </div>
    );
};

export default CreateBlog;
