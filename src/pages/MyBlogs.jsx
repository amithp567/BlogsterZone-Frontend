import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    MoreVertical,
    Edit,
    Trash2,
    Eye,
    EyeOff,
    Plus,
    Calendar,
} from "lucide-react";
import { toast } from "react-toastify";
import {
    getMyBlogs,
    deleteBlog,
    updateBlogPublish,
} from "../api/blog";
import { ErrorCatcher } from "../components/ErrorCatcher";

const MyBlogs = () => {
    const navigate = useNavigate();

    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeMenu, setActiveMenu] = useState(null);
    const [actionLoading, setActionLoading] = useState(null);

    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [selectedBlogId, setSelectedBlogId] = useState(null);

    const fetchBlogs = async () => {
        try {
            setLoading(true);

            const response = await getMyBlogs();
            const data = response.data ?? response;

            setBlogs(Array.isArray(data) ? data : data.results ?? []);
        } catch (error) {
            toast.error(ErrorCatcher(error));
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBlogs();
    }, []);

    const handleDelete = async (blogId) => {
        try {
            await deleteBlog(blogId);
            setBlogs((previous) =>
                previous.filter((blog) => blog.id !== blogId)
            );
            toast.success("Blog deleted successfully.");
        } catch (error) {
            ErrorCatcher(error);
        }finally{
            setShowDeleteModal(false)
            setSelectedBlogId(null)
        }
    };

    const handlePublishToggle = async (blog) => {
        try {
            setActionLoading(blog.id);

            await updateBlogPublish(blog.id, !blog.publish);

            setBlogs((previous) =>
                previous.map((item) =>
                    item.id === blog.id
                        ? { ...item, publish: !item.publish }
                        : item
                )
            );

            setActiveMenu(null);
            toast.success(
                blog.publish
                    ? "Blog unpublished successfully."
                    : "Blog published successfully."
            );
        } catch (error) {
            toast.error(ErrorCatcher(error));
        } finally {
            setActionLoading(null);
        }
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    };

    if (loading) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center">
                <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50">
            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

                <div className="mb-8 flex items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900">
                            My Blogs
                        </h1>
                        <p className="mt-1 text-sm text-slate-500">
                            Manage your blog posts.
                        </p>
                    </div>

                    <button
                        onClick={() => navigate("/blogs/create")}
                        className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm 
                        font-medium text-white transition hover:bg-blue-700"
                    >
                        <Plus size={18} />
                        Create Blog
                    </button>
                </div>

                {blogs.length === 0 ? (
                    <div className="rounded-xl border border-slate-200 bg-white px-6 py-16 text-center">
                        <h2 className="text-lg font-semibold text-slate-800">
                            No blogs yet
                        </h2>
                        <p className="mt-2 text-sm text-slate-500">
                            Start writing and share your first blog.
                        </p>
                        <button
                            onClick={() => navigate("/blogs/create")}
                            className="mt-5 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
                        >
                            Create your first blog
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {blogs.map((blog) => (
                            <article
                                key={blog.id}
                                className="relative overflow-visible rounded-xl border border-slate-200 bg-white transition hover:shadow-md"
                                onClick={()=>navigate(`/blogs/${blog.id}`)}
                            >
                                <div className="relative">
                                    <img
                                        src={blog.thumbnail || "/blog.jpeg"}
                                        alt={blog.title}
                                        className="h-48 w-full rounded-t-xl object-cover"
                                    />

                                    <div className="absolute right-3 top-3">
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setActiveMenu(activeMenu === blog.id ? null : blog.id);
                                            }}
                                            className="rounded-full bg-white p-2 text-slate-700 shadow hover:bg-slate-100"
                                            aria-label="Blog options"
                                        >
                                            <MoreVertical size={19} />
                                        </button>

                                        {activeMenu === blog.id && (
                                            <div className="absolute right-0 z-20 mt-2 w-44 overflow-hidden rounded-lg border
                                             border-slate-200 bg-white py-1 shadow-lg">
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        navigate(`/blogs/${blog.id}/edit`);
                                                    }}
                                                    className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50"
                                                >
                                                    <Edit size={16} />
                                                    Edit
                                                </button>

                                                <button
                                                    disabled={actionLoading === blog.id}
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        handlePublishToggle(blog);
                                                    }}
                                                    className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-slate-700 
                                                    hover:bg-slate-50 disabled:opacity-50"
                                                >
                                                    {blog.publish ? (
                                                        <>
                                                            <EyeOff size={16} />
                                                            Unpublish
                                                        </>
                                                    ) : (
                                                        <>
                                                            <Eye size={16} />
                                                            Publish
                                                        </>
                                                    )}
                                                </button>

                                                <button
                                                    disabled={actionLoading === blog.id}
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        setSelectedBlogId(blog.id);
                                                        setShowDeleteModal(true);
                                                    }}
                                                className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-red-600 
                                                    hover:bg-red-50 disabled:opacity-50"
                                                >
                                                    <Trash2 size={16} />
                                                    Delete
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="p-5">
                                    <div className="mb-3 flex items-center justify-between gap-2">
                                        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                                            {blog.category}
                                        </span>

                                        <span
                                            className={`rounded-full px-3 py-1 text-xs font-medium ${
                                                blog.publish
                                                    ? "bg-green-50 text-green-700"
                                                    : "bg-slate-100 text-slate-600"
                                            }`}
                                        >
                                            {blog.publish ? "Published" : "Draft"}
                                        </span>
                                    </div>

                                    <button
                                        onClick={(e) =>{
                                            e.stopPropagation();
                                            navigate(`/blogs/${blog.id}`)
                                        }}
                                        className="line-clamp-2 text-left text-lg font-semibold text-slate-900 hover:text-blue-600"
                                    >
                                        {blog.title}
                                    </button>

                                    <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
                                        <span className="flex items-center gap-1.5">
                                            <Calendar size={14} />
                                            {formatDate(blog.created_at)}
                                        </span>

                                        {blog.edited && (
                                            <span>Edited</span>
                                        )}
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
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
        </div>
    );
};

export default MyBlogs;
