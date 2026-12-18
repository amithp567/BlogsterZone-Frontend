
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ImagePlus, X } from "lucide-react";
import { toast } from "react-toastify";
import { getBlogDetail, updateBlog } from "../api/blog";
import { ErrorCatcher } from "../components/ErrorCatcher";

const EditBlog = () => {
    const { blogId } = useParams();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        title: "",
        content: "",
        publish: false,
        visibility: "PUBLIC",
        category: "",
    });

    const [thumbnail, setThumbnail] = useState(null);
    const [thumbnailPreview, setThumbnailPreview] = useState("");
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        const fetchBlog = async () => {
            try {
                const response = await getBlogDetail(blogId);
                const data = response.data ?? response;

                if (!data.owner) {
                    toast.error("You cannot edit this blog.");
                    navigate("/");
                    return;
                }

                setForm({
                    title: data.title || "",
                    content: data.content || "",
                    publish: data.publish ?? false,
                    visibility: data.visibility || "PUBLIC",
                    category: data.category || "",
                });

                setThumbnailPreview(data.thumbnail || "");
            } catch (error) {
                ErrorCatcher(error);
                navigate(`/blogs/${blogId}`, { replace: true });
            } finally {
                setLoading(false);
            }
        };

        fetchBlog();
    }, [blogId, navigate]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setForm((previous) => ({
            ...previous,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    const handleThumbnailChange = (e) => {
        const file = e.target.files?.[0];

        if (!file) return;

        setThumbnail(file);
        setThumbnailPreview(URL.createObjectURL(file));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!form.title.trim() || !form.content.trim()) {
            toast.error("Title and content are required.");
            return;
        }

        try {
            setSubmitting(true);

            const formData = new FormData();

            formData.append("title", form.title);
            formData.append("content", form.content);
            formData.append("publish", form.publish);
            formData.append("visibility", form.visibility);
            formData.append("category", form.category);

            if (thumbnail) {
                formData.append("thumbnail", thumbnail);
            }

            await updateBlog(blogId, formData);

            toast.success("Blog updated successfully.");
            navigate(`/blogs/${blogId}`, { replace: true });

        } catch (error) {
            ErrorCatcher(error);
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center">
                <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 px-4 py-10">
            <div className="mx-auto max-w-3xl">

                <button
                    type="button"
                    onClick={() => navigate(-1)}
                    className="mb-6 flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-blue-600"
                >
                    <ArrowLeft size={18} />
                    Back
                </button>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
                    <div className="mb-8">
                        <h1 className="text-2xl font-bold text-slate-900">
                            Edit Blog
                        </h1>
                        <p className="mt-1 text-sm text-slate-500">
                            Update your blog post.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">

                        <div>
                            <label className="mb-2 block text-sm font-medium text-slate-700">
                                Blog Title
                            </label>
                            <input
                                type="text"
                                name="title"
                                value={form.title}
                                onChange={handleChange}
                                placeholder="Enter blog title"
                                required
                                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none 
                                focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-slate-700">
                                Content
                            </label>
                            <textarea
                                name="content"
                                value={form.content}
                                onChange={handleChange}
                                placeholder="Write your blog content..."
                                rows={12}
                                required
                                className="w-full resize-y rounded-lg border border-slate-300 px-4 py-3 text-sm leading-7 
                                outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-slate-700">
                                Thumbnail
                            </label>

                            {thumbnailPreview && (
                                <div className="relative mb-3">
                                    <img
                                        src={thumbnailPreview}
                                        alt="Thumbnail preview"
                                        className="h-52 w-full rounded-lg border border-slate-200 object-cover"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => {
                                            setThumbnail(null);
                                            setThumbnailPreview("");
                                        }}
                                        className="absolute right-2 top-2 rounded-full bg-white p-2 text-slate-600 shadow hover:text-red-600"
                                    >
                                        <X size={17} />
                                    </button>
                                </div>
                            )}

                            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed 
                            border-slate-300 px-4 py-5 text-sm text-slate-600 hover:border-blue-400 hover:bg-blue-50">
                                <ImagePlus size={19} />
                                Choose thumbnail
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleThumbnailChange}
                                    className="hidden"
                                />
                            </label>
                        </div>

                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                            <div>
                                <label className="mb-2 block text-sm font-medium text-slate-700">
                                    Category
                                </label>
                                <select
                                    name="category"
                                    value={form.category}
                                    onChange={handleChange}
                                    required
                                    className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none 
                                    focus:border-blue-500"
                                >
                                    <option value="" disabled>
                                        Select category
                                    </option>
                                    <option value="TECHNOLOGY">Technology</option>
                                    <option value="LIFESTYLE">Lifestyle</option>
                                    <option value="EDUCATION">Education</option>
                                    <option value="TRAVEL">Travel</option>
                                    <option value="FOOD">Food</option>
                                    <option value="OTHER">Other</option>
                                </select>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-slate-700">
                                    Visibility
                                </label>
                                <select
                                    name="visibility"
                                    value={form.visibility}
                                    onChange={handleChange}
                                    className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none 
                                    focus:border-blue-500"
                                >
                                    <option value="PUBLIC">Public</option>
                                    <option value="PRIVATE">Private</option>
                                </select>
                            </div>
                        </div>

                        <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-200 p-4">
                            <input
                                type="checkbox"
                                name="publish"
                                checked={form.publish}
                                onChange={handleChange}
                                className="h-4 w-4 accent-blue-600"
                            />
                            <div>
                                <p className="text-sm font-medium text-slate-800">
                                    Publish blog
                                </p>
                                <p className="text-xs text-slate-500">
                                    Make this blog available according to its visibility setting.
                                </p>
                            </div>
                        </label>

                        <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
                            <button
                                type="button"
                                onClick={() => navigate(-1)}
                                className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium 
                                text-slate-600 hover:bg-slate-50"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                disabled={submitting}
                                className="rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-medium text-white 
                                hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {submitting ? "Saving..." : "Save Changes"}
                            </button>
                        </div>

                    </form>
                </div>
            </div>
        </div>
    );
};

export default EditBlog;
