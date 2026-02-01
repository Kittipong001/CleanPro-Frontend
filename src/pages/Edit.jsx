import { useEffect, useState, useContext, useRef } from "react";
import { useParams, useNavigate } from "react-router";
import Swal from "sweetalert2";
import { UserContext } from "../context/UserContext";
import PostService from "../services/post.service";
import Editor from "../components/Editor";

const Edit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { userInfo } = useContext(UserContext);
  const editorRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [content, setContent] = useState("");

  const [post, setPost] = useState({
    title: "",
    summary: "",
    content: "",
    cover: "",
  });

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const response = await PostService.getById(id);
        if (response.status === 200) {
          setPost(response.data);
          setContent(response.data.content || "");
          if (response.data.author._id !== userInfo?.id) {
            Swal.fire({
              title: "Access Denied",
              text: "คุณไม่มีสิทธิ์แก้ไขโพสต์นี้",
              icon: "error",
              confirmButtonColor: "#9333ea"
            });
            navigate("/");
            return;
          }
        }
      } catch (error) {
        Swal.fire({
          title: "Error",
          text: error?.response?.data?.message || error.message,
          icon: "error",
          confirmButtonColor: "#9333ea"
        });
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id, userInfo, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPost((prev) => ({ ...prev, [name]: value }));
  };

  const handleContentChange = (value) => {
    setContent(value);
    setPost((prev) => ({ ...prev, content: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!post.title || !post.content) {
      Swal.fire("Error", "โปรดกรอกหัวข้อและเนื้อหา", "warning");
      return;
    }

    setSaving(true);
    try {
      const response = await PostService.updatePost(id, post);
      if (response.status === 200) {
        Swal.fire({
          title: "Updated!",
          text: "แก้ไขโพสต์เรียบร้อยแล้ว",
          icon: "success",
          confirmButtonColor: "#9333ea"
        }).then(() => {
          navigate(`/post/${id}`);
        });
      }
    } catch (error) {
      Swal.fire("Error", error?.response?.data?.message || error.message, "error");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <span className="loading loading-dots loading-lg text-purple-600"></span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        
        {/* Navigation & Title */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              Edit <span className="text-purple-600">Post</span>
            </h1>
            <p className="text-slate-500">ปรับปรุงเนื้อหาของคุณให้ดียิ่งขึ้น</p>
          </div>
          <button 
            onClick={() => navigate(-1)} 
            className="btn btn-ghost text-purple-600 hover:bg-purple-50 rounded-full"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back
          </button>
        </div>

        {/* Edit Form Card */}
        <div className="card bg-white shadow-xl shadow-purple-100/50 border border-purple-50 overflow-hidden">
          <div className="card-body p-6 sm:p-10">
            <form onSubmit={handleSubmit} className="space-y-8">
              
              {/* Cover Preview & Input */}
              <div className="space-y-4">
                <label className="text-sm font-semibold text-slate-700 uppercase tracking-wider">Cover Image</label>
                {post.cover && (
                  <div className="relative group aspect-video rounded-2xl overflow-hidden shadow-inner bg-slate-100">
                    <img src={post.cover} alt="Cover" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="text-white text-sm bg-black/40 px-3 py-1 rounded-full backdrop-blur-md">Preview Mode</span>
                    </div>
                  </div>
                )}
                <input
                  type="text"
                  name="cover"
                  value={post.cover}
                  onChange={handleChange}
                  placeholder="Paste image URL here..."
                  className="input input-bordered w-full focus:border-purple-400 focus:ring-2 focus:ring-purple-100 transition-all bg-slate-50"
                />
              </div>

              {/* Title Input */}
              <div className="form-control">
                <label className="text-sm font-semibold text-slate-700 uppercase tracking-wider mb-2">Title</label>
                <input
                  type="text"
                  name="title"
                  value={post.title}
                  onChange={handleChange}
                  placeholder="ใส่หัวข้อที่น่าสนใจ..."
                  className="input input-bordered w-full text-xl font-bold focus:border-purple-400 focus:ring-2 focus:ring-purple-100 bg-slate-50 h-14"
                />
              </div>

              {/* Summary Input */}
              <div className="form-control">
                <label className="text-sm font-semibold text-slate-700 uppercase tracking-wider mb-2">Summary</label>
                <textarea
                  name="summary"
                  value={post.summary}
                  onChange={handleChange}
                  placeholder="เขียนคำโปรยสั้นๆ..."
                  className="textarea textarea-bordered w-full focus:border-purple-400 focus:ring-2 focus:ring-purple-100 bg-slate-50 text-base"
                  rows="3"
                />
              </div>

              {/* Content Editor */}
              <div className="form-control">
                <label className="text-sm font-semibold text-slate-700 uppercase tracking-wider mb-2">Content</label>
                <div className="prose-purple">
                   <Editor
                    value={content}
                    onChange={handleContentChange}
                    ref={editorRef}
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col-reverse sm:flex-row gap-4 pt-6 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  className="btn btn-ghost flex-1 rounded-xl text-slate-500 hover:bg-slate-100"
                >
                  Discard Changes
                </button>
                <button
                  type="submit"
                  className={`btn bg-gradient-to-r from-purple-600 to-indigo-600 border-none text-white flex-[2] rounded-xl shadow-lg shadow-purple-200 hover:scale-[1.02] transition-transform ${saving ? "loading" : ""}`}
                  disabled={saving}
                >
                  {saving ? "Saving..." : "Update Post"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Edit;