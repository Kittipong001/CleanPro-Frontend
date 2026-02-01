import { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import api from '../services/api';
import Swal from 'sweetalert2';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/auth/signup', formData);
      Swal.fire({
        icon: 'success',
        title: 'สมัครสมาชิกสำเร็จ!',
        text: 'คุณสามารถเข้าสู่ระบบได้แล้ว',
      });
      navigate('/login');
    } catch (err) {
      Swal.fire({
        icon: 'error',
        title: 'สมัครสมาชิกไม่สำเร็จ',
        text: err.response?.data?.message || 'เกิดข้อผิดพลาดบางอย่าง'
      });
    }
  };

  return (
    <div className="hero min-h-[80vh] bg-base-100">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="text-center lg:text-left ml-0 lg:ml-10">
          <h1 className="text-5xl font-bold text-primary">สมัครเลย!</h1>
          <p className="py-6 text-lg">สร้างบัญชีเพื่อเริ่มจองบริการทำความสะอาดมืออาชีพ</p>
        </div>
        <div className="card shrink-0 w-full max-w-sm shadow-2xl bg-base-100 glass">
          <form className="card-body" onSubmit={handleSubmit}>
            <div className="form-control">
              <label className="label">
                <span className="label-text">ชื่อผู้ใช้</span>
              </label>
              <input type="text" name="username" placeholder="username" className="input input-bordered" required onChange={handleChange} />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text">อีเมล</span>
              </label>
              <input type="email" name="email" placeholder="email" className="input input-bordered" required onChange={handleChange} />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text">รหัสผ่าน</span>
              </label>
              <input type="password" name="password" placeholder="password" className="input input-bordered" required onChange={handleChange} />
            </div>
            <div className="form-control mt-6">
              <button className="btn btn-primary">สมัครสมาชิก</button>
            </div>
            <p className="text-center mt-4">มีบัญชีอยู่แล้ว? <Link to="/login" className="link link-primary">เข้าสู่ระบบ</Link></p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;