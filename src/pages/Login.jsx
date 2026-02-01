import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router';
import api from '../services/api';
import Swal from 'sweetalert2';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/signin', { email, password });
      login(res.data, res.data.accessToken);
      Swal.fire({
        icon: 'success',
        title: 'ยินดีต้อนรับกลับมา!',
        text: `สวัสดีคุณ ${res.data.username}`,
        timer: 1500,
        showConfirmButton: false
      });
      navigate('/');
    } catch (err) {
      Swal.fire({
        icon: 'error',
        title: 'เข้าสู่ระบบไม่สำเร็จ',
        text: err.response?.data?.message || 'อีเมลหรือรหัสผ่านไม่ถูกต้อง'
      });
    }
  };

  return (
    <div className="hero min-h-[80vh] bg-base-100">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="text-center lg:text-left ml-0 lg:ml-10">
          <h1 className="text-5xl font-bold text-primary">เข้าสู่ระบบ</h1>
          <p className="py-6 text-lg">เข้าถึงประวัติการจองและจัดการนัดหมายของคุณได้อย่างง่ายดาย</p>
        </div>
        <div className="card shrink-0 w-full max-w-sm shadow-2xl bg-base-100 glass">
          <form className="card-body" onSubmit={handleSubmit}>
            <div className="form-control">
              <label className="label">
                <span className="label-text">อีเมล</span>
              </label>
              <input
                type="email"
                placeholder="email"
                className="input input-bordered"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text">รหัสผ่าน</span>
              </label>
              <input
                type="password"
                placeholder="password"
                className="input input-bordered"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <label className="label">
                <a href="#" className="label-text-alt link link-hover">ลืมรหัสผ่าน?</a>
              </label>
            </div>
            <div className="form-control mt-6">
              <button className="btn btn-primary">เข้าสู่ระบบ</button>
            </div>
            <p className="text-center mt-4">ยังไม่มีบัญชีใช่ไหม? <Link to="/register" className="link link-primary">สมัครสมาชิก</Link></p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;