import { useState, useRef } from "react";
import { useNavigate } from "react-router";
import Swal from "sweetalert2";
import PostService from "../services/post.service";
import Editor from "../components/Editor";

const Create = () => {
  const [postDetail, setPostDetail] = useState({
    title: "",
    summary: "",
    content: "",
    file: null,
  });
  const [content, setContent] = useState("");
  const editorRef = useRef(null);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "file") {
      setPostDetail({ ...postDetail, [name]: e.target.files[0] });
    } else {
      setPostDetail({ ...postDetail, [name]: value });
    }
  };

  const handleContentChange = (value) => {
    setContent(value);
    // แก้ไข Logic เล็กน้อยเพื่อให้ข้อมูล content อัปเดตล่าสุดเข้า State หลัก
    setPostDetail((prev) => ({ ...prev, content: value }));
  };

  const handleSubmit = async () => {
    try {
      if (!postDetail.title || !content) {
        Swal.fire({
          title: "ข้อมูลไม่ครบ",
          text: "กรุณากรอกหัวข้อและเนื้อหาให้เรียบร้อย",
          icon: "warning",
          confirmButtonColor: "#9333ea",
        });
        return;
      }

      const data = new FormData();
      data.set("title", postDetail.title);
      data.set("summary", postDetail.summary);
      data.set("content", postDetail.content);
      data.set("file", postDetail.file);

      const response = await PostService.createPost(data);
      if (response.status === 200) {
        Swal.fire({
          title: "สำเร็จ!",
          text: "สร้างโพสต์ใหม่เรียบร้อยแล้ว",
          icon: "success",
          confirmButtonColor: "#9333ea",
        }).then(() => {
          setPostDetail({
            title: "",
            summary: "",
            content: "",
            file: null,
          });
          navigate("/");
        });
      }
    } catch (error) {
      Swal.fire({
        title: "เกิดข้อผิดพลาด",
        text: error?.response?.data?.message || error.message,
        icon: "error",
        confirmButtonColor: "#9333ea",
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-10">
          <h2 className="text-4xl font-extrabold text-slate-800 mb-2">
            Create New <span className="text-purple-600">Post</span>
          </h2>
          <p className="text-slate-500 text-lg">แบ่งปันเรื่องราวและไอเดียใหม่ๆ ของคุณ</p>
        </div>

        {/* Main Form Card */}
        <div className="card bg-white shadow-xl shadow-purple-100/50 border border-purple-50">
          <div className="card-body p-6 sm:p-10 space-y-8">
            
            {/* Title Input */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-bold text-slate-700 uppercase tracking-wide">Title</span>
              </label>
              <input
                type="text"
                name="title"
                value={postDetail.title}
                onChange={handleChange}
                placeholder="ระบุหัวข้อบทความ..."
                className="input input-bordered w-full text-lg h-14 focus:border-purple-400 focus:ring-2 focus:ring-purple-100 bg-slate-50 transition-all"
                required
              />
            </div>

            {/* Summary Input */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-bold text-slate-700 uppercase tracking-wide">Summary</span>
              </label>
              <input
                type="text"
                name="summary"
                value={postDetail.summary}
                onChange={handleChange}
                placeholder="สรุปสั้นๆ เกี่ยวกับบทความนี้..."
                className="input input-bordered w-full h-12 focus:border-purple-400 focus:ring-2 focus:ring-purple-100 bg-slate-50 transition-all"
                required
              />
            </div>

            {/* Content Editor */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-bold text-slate-700 uppercase tracking-wide">Content</span>
              </label>
              <div className="min-h-[300px] rounded-xl overflow-hidden border border-slate-200">
                <Editor
                  value={content}
                  onChange={handleContentChange}
                  ref={editorRef}
                />
              </div>
            </div>

            {/* File Upload */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-bold text-slate-700 uppercase tracking-wide">Cover Image</span>
              </label>
              <input
                type="file"
                name="file"
                onChange={handleChange}
                className="file-input file-input-bordered file-input-primary w-full bg-slate-50"
                required
              />
              <p className="text-xs text-slate-400 mt-2 italic">* แนะนำรูปภาพแนวนอนขนาด 1200x600px</p>
            </div>

            {/* Submit Button */}
            <div className="flex pt-6">
              <button
                className="btn bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 border-none text-white w-full h-14 rounded-xl text-xl font-bold shadow-lg shadow-purple-100 transition-transform hover:scale-[1.01]"
                onClick={handleSubmit}
              >
                Publish Post
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Create;