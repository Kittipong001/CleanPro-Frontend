import { Link, useNavigate } from 'react-router';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="navbar fixed top-0 z-50 backdrop-blur-lg bg-base-100/80 border-b border-base-200/50 shadow-sm transition-all duration-300">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden text-teal-700">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /></svg>
                    </div>
                    <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow-xl bg-base-100/95 backdrop-blur-md rounded-2xl w-52 border border-slate-100">
                        <li><Link to="/">หน้าแรก</Link></li>
                        {user && <li><Link to="/booking">การจองของฉัน</Link></li>}
                        {user?.role === 'admin' && <li><Link to="/admin">จัดการระบบ</Link></li>}
                    </ul>
                </div>
                <Link to="/" className="btn btn-ghost text-2xl font-extrabold tracking-tight text-slate-800 hover:bg-transparent">
                    Clean<span className="text-teal-600">Pro</span><span className="w-2 h-2 rounded-full bg-amber-400 mt-3 ml-0.5"></span>
                </Link>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1 gap-4 font-medium text-slate-600">
                    <li><Link to="/" className="hover:text-teal-600 transition-colors duration-200">หน้าแรก</Link></li>
                    {user && <li><Link to="/booking" className="hover:text-teal-600 transition-colors duration-200">การจองของฉัน</Link></li>}
                    {user?.role === 'admin' && <li><Link to="/admin" className="hover:text-teal-600 transition-colors duration-200">จัดการระบบ</Link></li>}
                </ul>
            </div>
            <div className="navbar-end gap-3">
                {user ? (
                    <div className="dropdown dropdown-end">
                        <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar ring ring-teal-500/20 ring-offset-2 transition-all hover:ring-teal-500">
                            <div className="bg-gradient-to-tr from-teal-500 to-emerald-400 text-white rounded-full w-10 shadow-lg justify-center items-center flex">
                                <span className="text-lg font-bold capitalize pt-1">{user.username[0]}</span>
                            </div>
                        </div>
                        <ul tabIndex={0} className="mt-4 z-[1] p-2 shadow-xl menu menu-sm dropdown-content bg-base-100/95 backdrop-blur-md rounded-2xl w-52 border border-slate-100">
                            <li className="menu-title px-4 py-2 text-slate-400 font-semibold">{user.username}</li>
                            <li><button onClick={handleLogout} className="text-error hover:bg-error/10 font-medium">ออกจากระบบ</button></li>
                        </ul>
                    </div>
                ) : (
                    <>
                        <Link to="/login" className="btn btn-ghost btn-sm rounded-full text-slate-600 hover:text-teal-700">เข้าสู่ระบบ</Link>
                        <Link to="/register" className="btn btn-primary btn-sm rounded-full px-6 shadow-lg shadow-teal-500/20 hover:shadow-teal-500/40 text-white border-none bg-gradient-to-r from-teal-600 to-emerald-500">สมัครสมาชิก</Link>
                    </>
                )}
            </div>
        </div>
    );
};

export default Navbar;
