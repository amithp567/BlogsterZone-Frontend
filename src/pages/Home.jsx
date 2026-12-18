
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Search, CalendarDays, UserCircle, ArrowRight, X } from "lucide-react";
import { getBlogs } from "../api/blog";
import { ErrorCatcher } from "../components/ErrorCatcher";

const categories = [
    "TECHNOLOGY",
    "ENTERTAINMENT",
    "EDUCATION",
    "BUSINESS",
    "FINANCE",
    "HEALTH",
    "LIFESTYLE",
    "TRAVEL",
    "FOOD",
    "SPORTS",
    "SCIENCE",
    "POLITICS",
    "INTERNATIONAL",
    "NEWS",
    "PERSONAL",
    "OTHER",
];

const Home = () => {
    const [blogs, setBlogs] = useState([]);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("");
    const [ordering, setOrdering] = useState("-created_at");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [page, setPage] = useState(1);
    const [nextPage, setNextPage] = useState(false);
    const [previousPage, setPreviousPage] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            fetchBlogs();
        }, 400);

        return () => clearTimeout(timer);
    }, [search, category, ordering, page]);

    const fetchBlogs = async () => {
        setLoading(true);
        setError("");

        try {
            const response = await getBlogs({
                search: search.trim(),
                category: category,
                ordering: ordering,
                page: page,
            });

            const data = response.data ?? response;

            if (Array.isArray(data)) {
                setBlogs(data);
                setNextPage(false);
                setPreviousPage(false);
            } else {
                setBlogs(data.results || []);
                setNextPage(!!data.next);
                setPreviousPage(!!data.previous);
            }

        } catch (error) {
            setError(ErrorCatcher(error));
            setBlogs([]);
        } finally {
            setLoading(false);
        }
    };

    const handleCategoryChange = (value) => {
        setCategory(value);
        setPage(1);
    };

    const handleOrderingChange = (value) => {
        setOrdering(value);
        setPage(1);
    };

    const handleSearchChange = (value) => {
        setSearch(value);
        setPage(1);
    };

    const formatDate = (date) => {
        if (!date) return "";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    };

    const getAuthorName = (author) => {
        if (!author) return "Unknown";

        if (typeof author === "string") return author;

        return author.username || author.name || "Unknown";
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <div className="flex-1 flex flex-col max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
                <div className="bg-white border border-slate-200 rounded-xl p-4 mb-8">

                    <div className="flex flex-col lg:flex-row gap-4">

                        <div className="relative flex-1">
                            <Search
                                size={19}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                type="text"
                                value={search}
                                onChange={(e) =>
                                    handleSearchChange(e.target.value)
                                }
                                placeholder="Search blogs..."
                                className="w-full pl-10 pr-10 py-3 rounded-lg border border-slate-200 text-sm outline-none 
                                focus:border-blue-500 transition"
                            />

                            {search && (
                                <button
                                    onClick={() => handleSearchChange("")}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                                >
                                    <X size={17} />
                                </button>
                            )}
                        </div>

                        <select
                            value={category}
                            onChange={(e) =>
                                handleCategoryChange(e.target.value)
                            }
                            className="px-4 py-3 rounded-lg border border-slate-200 text-sm text-slate-600 outline-none 
                            focus:border-blue-500 bg-white"
                        >
                            <option value="">All Categories</option>

                            {categories.map((item) => (
                                <option key={item} value={item}>
                                    {item.charAt(0) + item.slice(1).toLowerCase()}
                                </option>
                            ))}
                        </select>

                        {/* Ordering */}
                        <select
                            value={ordering}
                            onChange={(e) =>
                                handleOrderingChange(e.target.value)
                            }
                            className="px-4 py-3 rounded-lg border border-slate-200 text-sm text-slate-600 
                            outline-none focus:border-blue-500 bg-white"
                        >
                            <option value="-created_at">Newest First</option>
                            <option value="created_at">Oldest First</option>
                        </select>

                    </div>
                </div>

                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h2 className="text-xl font-bold text-slate-800">
                            Explore Blogs
                        </h2>

                        <p className="text-sm text-slate-500 mt-1">
                            Discover interesting articles from our community.
                        </p>
                    </div>
                </div>

                {loading && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[1, 2, 3, 4, 5, 6].map((item) => (
                            <div
                                key={item}
                                className="bg-white rounded-xl border border-slate-200 overflow-hidden animate-pulse"
                            >
                                <div className="h-48 bg-slate-200" />
                                <div className="p-5 space-y-3">
                                    <div className="h-4 bg-slate-200 rounded w-1/3" />
                                    <div className="h-5 bg-slate-200 rounded w-3/4" />
                                    <div className="h-4 bg-slate-200 rounded w-full" />
                                    <div className="h-4 bg-slate-200 rounded w-2/3" />
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {!loading && error && (
                    <div className="text-center py-16 bg-white rounded-xl border border-slate-200">
                        <p className="text-red-500 text-sm">{error}</p>

                        <button
                            onClick={fetchBlogs}
                            className="mt-4 text-sm text-blue-500 font-semibold hover:underline"
                        >
                            Try Again
                        </button>
                    </div>
                )}

                {!loading && !error && (
                    <>
                        {blogs.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                                {blogs.map((blog) => (
                                    <Link
                                        to={`/blogs/${blog.id}`}
                                        key={blog.id}
                                        className="group bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-md transition"
                                    >

                                        {blog.thumbnail ? (
                                            <img
                                                src={blog.thumbnail}
                                                alt={blog.title}
                                                className="w-full h-48 object-cover"
                                            />
                                        ) : (
                                            <div className="w-full h-48 bg-slate-100 flex items-center justify-center">
                                                <span className="text-slate-400 text-sm">
                                                    No thumbnail available
                                                </span>
                                            </div>
                                        )}

                                        <div className="p-5">

                                            <span className="inline-block text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                                                {blog.category}
                                            </span>

                                            <h3 className="mt-3 text-lg font-bold text-slate-800 line-clamp-2 group-hover:text-blue-600 transition">
                                                {blog.title}
                                            </h3>

                                            <p className="mt-2 text-sm text-slate-500 line-clamp-3">
                                                {blog.content}
                                            </p>

                                            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">

                                                <div className="flex items-center gap-2 text-slate-500">
                                                    <UserCircle size={17} />

                                                    <span className="text-xs font-medium">
                                                        {getAuthorName(blog.username)}
                                                    </span>
                                                </div>

                                                <div className="flex items-center gap-1 text-slate-400">
                                                    <CalendarDays size={14} />

                                                    <span className="text-xs">
                                                        {formatDate(blog.created_at)}
                                                    </span>
                                                </div>

                                            </div>

                                            <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-blue-600">
                                                Read More
                                                <ArrowRight
                                                    size={16}
                                                    className="group-hover:translate-x-1 transition"
                                                />
                                            </div>

                                        </div>
                                    </Link>
                                ))}

                            </div>
                        ) : (
                            <div className="bg-white border border-slate-200 rounded-xl py-16 text-center">
                                <Search
                                    size={35}
                                    className="mx-auto text-slate-300"
                                />

                                <h3 className="mt-4 font-semibold text-slate-700">
                                    No blogs found
                                </h3>

                                <p className="mt-2 text-sm text-slate-400">
                                    Try changing your search or filters.
                                </p>

                                <button
                                    onClick={() => {
                                        setSearch("");
                                        setCategory("");
                                        setOrdering("-created_at");
                                        setPage(1);
                                    }}
                                    className="mt-5 text-sm font-semibold text-blue-600 hover:underline"
                                >
                                    Clear Filters
                                </button>
                            </div>
                        )}
                    </>
                )}

                {!loading && !error && (
                    <div className="mt-auto pt-10 flex justify-center items-center gap-4">

                        <button
                            disabled={!previousPage}
                            onClick={() => setPage((prev) => prev - 1)}
                            className="px-5 py-2 rounded-lg border border-slate-200 text-sm font-medium text-slate-600 hover:bg-white disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                            Previous
                        </button>

                        <span className="text-sm text-slate-500">
                            Page {page}
                        </span>

                        <button
                            disabled={!nextPage}
                            onClick={() => setPage((prev) => prev + 1)}
                            className="px-5 py-2 rounded-lg border border-slate-200 text-sm font-medium text-slate-600 hover:bg-white disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                            Next
                        </button>

                    </div>
                )}

            </div>
        </div>
    );
};

export default Home;
