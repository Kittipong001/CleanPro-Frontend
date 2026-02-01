import { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router";
import Swal from "sweetalert2";
import { UserContext } from "../context/UserContext";
import PostService from "../services/post.service";

const PostDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { userInfo } = useContext(UserContext);
  const [loading, setLoading] = useState(true);

  const [post, setPost] = useState({
    _id: "",
    title: "",
    createdAt: "",
    author: {},
    content: "",
    cover: "",
    summary: "",
  });

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('th-TH', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const response = await PostService.getById(id);
        if (response.status === 200) {
          setPost(response.data);
        }
      } catch (error) {
        Swal.fire({
          title: "Post Detail",
          icon: "error",
          text: error?.response?.data?.message || error.message,
          confirmButtonColor: "#9333ea"
        });
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
  }, [id]);

  const handleDelete = async () => {
    const result = await Swal.fire({
      title: 'ลบโพสต์นี้หรือไม่?',
      text: "คุณจะไม่สามารถย้อนกลับข้อมูลนี้ได้!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'ยืนยันการลบ',
      cancelButtonText: 'ยกเลิก'
    });

    if (!result.isConfirmed) return;

    try {
      const response = await PostService.deletePost(post._id);
      if (response.status === 200) {
        Swal.fire({
          title: "Deleted!",
          text: "ลบโพสต์เรียบร้อยแล้ว",
          icon: "success",
          confirmButtonColor: "#9333ea"
        }).then(() => {
          navigate("/");
        });
      }
    } catch (error) {
      Swal.fire({
        title: "Error",
        text: error?.response?.data?.message || error.message,
        icon: "error",
        confirmButtonColor: "#9333ea"
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <span className="loading loading-spinner loading-lg text-purple-600"></span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Hero Image Section */}
      <div className="relative h-[45vh] sm:h-[60vh] overflow-hidden">
        <img
          src={post.cover || "https://via.placeholder.com/1200x600?text=No+Image"}
          alt={post.title}
          className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
        />
        {/* ไล่สีให้ด้านล่างภาพกลมกลืนกับพื้นหลังหน้าเว็บ */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-transparent to-black/30"></div>

        {/* Breadcrumb บนภาพ */}
        <div className="absolute top-6 left-6 z-20">
          <div className="text-sm breadcrumbs bg-white/20 backdrop-blur-md px-4 py-2 rounded-full text-white border border-white/30 shadow-lg">
            <ul>
              <li><a href="/" className="hover:text-purple-200 transition-colors">Home</a></li>
              <li className="font-semibold">Post Detail</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-4 max-w-4xl -mt-24 sm:-mt-32 relative z-10">
        <article className="bg-white rounded-3xl shadow-xl shadow-slate-200/60 border border-slate-100 p-6 sm:p-12">
          
          {/* Title */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-800 mb-8 leading-[1.2]">
            {post.title}
          </h1>

          {/* Author & Actions Bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-10 pb-8 border-b border-slate-100">
            <div className="flex items-center gap-4">
              <div className="avatar ring-2 ring-purple-100 ring-offset-2 rounded-full">
                <div className="bg-gradient-to-br from-purple-500 to-indigo-600 text-white rounded-full w-14">
                  <span className="text-xl font-bold">{post.author?.username?.charAt(0).toUpperCase()}</span>
                </div>
              </div>
              <div>
                <p className="text-lg font-bold text-slate-800">@{post.author?.username}</p>
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {formatDate(post.createdAt)}
                </div>
              </div>
            </div>

            {/* Edit/Delete Buttons for Author */}
            {userInfo?.id === post.author?._id && (
              <div className="flex gap-2 w-full sm:w-auto">
                <a href={`/edit/${post._id}`} className="btn btn-warning btn-sm sm:btn-md rounded-xl gap-2 flex-1 sm:flex-none bg-amber-400 hover:bg-amber-500 border-none text-white">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  Edit
                </a>
                <button onClick={handleDelete} className="btn btn-error btn-sm sm:btn-md rounded-xl gap-2 flex-1 sm:flex-none bg-rose-500 hover:bg-rose-600 border-none text-white">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  Delete
                </button>
              </div>
            )}
          </div>

          {/* Summary Box */}
          {post.summary && (
            <div className="bg-purple-50/50 rounded-2xl p-8 mb-10 border-l-8 border-purple-500 relative">
              <span className="absolute -top-4 left-4 text-5xl text-purple-200">"</span>
              <p className="text-xl text-slate-700 italic leading-relaxed relative z-10">{post.summary}</p>
            </div>
          )}

          {/* HTML Content */}
          <div
            className="prose prose-lg max-w-none 
                       prose-slate prose-p:leading-relaxed prose-p:text-slate-600
                       prose-headings:text-slate-800 prose-headings:font-bold
                       prose-img:rounded-2xl prose-img:shadow-lg
                       prose-strong:text-purple-700 prose-a:text-purple-600 prose-a:no-underline hover:prose-a:underline"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Footer Navigation */}
          <div className="mt-16 pt-8 border-t border-slate-100 flex justify-center">
            <button 
              onClick={() => navigate(-1)} 
              className="btn btn-ghost text-purple-600 hover:bg-purple-50 rounded-full px-8 gap-3 group"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transform group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              กลับสู่หน้าหลัก
            </button>
          </div>
        </article>
      </div>
    </div>
  );
};

export default PostDetail;