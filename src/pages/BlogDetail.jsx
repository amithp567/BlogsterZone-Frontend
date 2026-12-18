import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Calendar, Clock, Edit, Trash2, User } from "lucide-react";
import { toast } from "react-toastify";
import { getBlogDetail, deleteBlog } from "../api/blog";
import { ErrorCatcher } from "../components/ErrorCatcher";

const BlogDetail = () => {
    const { blogId } = useParams();
    const navigate = useNavigate();

    const [blog, setBlog] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [selectedBlogId, setSelectedBlogId] = useState(null);

    useEffect(() => {
        const fetchBlog = async () => {
            try {
                setLoading(true);
                setError(false);

                const response = await getBlogDetail(blogId);
                const data = response.data ?? response;

                setBlog(data);
            } catch (err) {
                setError(true);
                toast.error(ErrorCatcher(err));
            } finally {
                setLoading(false);
            }
        };

        fetchBlog();
    }, [blogId]);

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric",
        });
    };

    const handleDelete = async (blogId) => {
        try {
            await deleteBlog(blogId);
            toast.success("Blog deleted successfully.");
            navigate('/blogs/my', {replace:true})
        } catch (error) {
            ErrorCatcher(error);
        }finally{
            setShowDeleteModal(false)
            setSelectedBlogId(null)
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />
            </div>
        );
    }

    if (error || !blog) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 px-4">
                <h2 className="text-xl font-semibold text-slate-800">
                    Blog not found
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                    This blog may have been deleted or is unavailable.
                </p>
                <button
                    onClick={() => navigate("/")}
                    className="mt-5 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
                >
                    Back to Home
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50">
            <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">

                <button
                    onClick={() => navigate(-1)}
                    className="mb-6 flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-blue-600"
                >
                    <ArrowLeft size={18} />
                    Back
                </button>

                <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white">

                    {blog.thumbnail && (
                        <img
                            src={blog.thumbnail}
                            alt={blog.title}
                            className="h-64 w-full object-cover sm:h-96"
                        />
                    )}

                    <div className="p-5 sm:p-8">

                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                                {blog.category}
                            </span>

                            {blog.owner && (
                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={() => navigate(`/blogs/${blog.id}/edit`)}
                                        className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm 
                                        text-slate-600 hover:bg-slate-50"
                                    >
                                        <Edit size={15} />
                                        Edit
                                    </button>

                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setSelectedBlogId(blog.id);
                                            setShowDeleteModal(true);
                                        }}
                                        className="flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm 
                                        text-red-600 hover:bg-red-50"
                                    >
                                        <Trash2 size={15} />
                                        Delete
                                    </button>
                                </div>
                            )}
                        </div>

                        <h1 className="mt-5 text-2xl font-bold leading-tight text-slate-900 sm:text-4xl">
                            {blog.title}
                        </h1>

                        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-slate-500">
                            <div className="flex items-center gap-2">
                                <User size={16} />
                                <span>{blog.username}</span>
                            </div>

                            <div className="flex items-center gap-2">
                                <Calendar size={16} />
                                <span>{formatDate(blog.created_at)}</span>
                            </div>

                            {blog.edited && (
                                <div className="flex items-center gap-2">
                                    <Clock size={16} />
                                    <span>{blog.edited && <span>(edited)</span>}</span>
                                </div>
                            )}
                        </div>

                        <div className="my-8 border-t border-slate-100" />

                        <div className="whitespace-pre-wrap break-words text-base leading-8 text-slate-700">
                            {blog.content}
                        </div>

                        {blog.images?.length > 0 && (
                            <div className="mt-10">
                                <h2 className="mb-5 text-xl font-semibold text-slate-900">
                                    Images
                                </h2>

                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    {blog.images.map((image) => (
                                        <img
                                            key={image.id}
                                            src={image.image}
                                            alt="Blog"
                                            className="h-64 w-full rounded-xl border border-slate-200 object-cover"
                                        />
                                    ))}
                                </div>
                            </div>
                        )}

                    </div>
                </article>
            </div>
            {showDeleteModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="w-full max-w-sm rounded-xl bg-white p-6 shadow-xl"
                    >
                        <h2 className="text-lg font-semibold text-gray-900">
                            Delete Blog?
                        </h2>

                        <p className="mt-2 text-sm text-gray-600">
                            Are you sure you want to delete this blog? This action cannot be undone.
                        </p>

                        <div className="mt-6 flex justify-end gap-3">
                            <button
                                onClick={() => {
                                    setShowDeleteModal(false);
                                    setSelectedBlogId(null);
                                }}
                                className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={() => {
                                    handleDelete(selectedBlogId);
                                    setShowDeleteModal(false);
                                    setSelectedBlogId(null);
                                }}
                                className="rounded-lg bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default BlogDetail;
