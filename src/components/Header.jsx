import { useContext } from "react";
import { UserContext } from "../context/UserContext";

const Header = () => {
  const { userInfo, logOut } = useContext(UserContext);
  const username = userInfo?.username;

  return (
    // ปรับ Navbar ให้มีความโปร่งแสง (glass) และติดด้านบน (sticky)
    <div className="navbar bg-white/80 backdrop-blur-md sticky top-0 z-50 shadow-sm border-b border-purple-100 px-4 lg:px-8">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden text-purple-600">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>
        </div>
        {/* โลโก้เน้นสีม่วงเข้มดูทันสมัย */}
        <a className="btn btn-ghost text-2xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent hover:scale-105 transition-transform" href="/">
          SE NPRU Blog
        </a>
      </div>

      <div className="navbar-center hidden lg:flex">
        {/* เว้นไว้สำหรับเมนูเพิ่มเติมในอนาคต */}
      </div>

      {username ? (
        <div className="navbar-end gap-3">
          {/* ปุ่ม Create Post แบบไล่เฉดสีม่วง */}
          <a 
            className="btn bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white border-none rounded-full px-6 shadow-md shadow-purple-200 hidden sm:flex" 
            href="/create"
          >
            Create Post
          </a>
          {/* ปุ่ม Logout แบบ Outlined ม่วง */}
          <button 
            className="btn btn-outline border-purple-200 hover:bg-purple-50 hover:text-purple-700 hover:border-purple-300 rounded-full" 
            onClick={logOut}
          >
            Logout <span className="hidden sm:inline text-purple-400 font-normal ml-1">({username})</span>
          </button>
        </div>
      ) : (
        <div className="navbar-end gap-2">
          {/* ปุ่ม Login แบบเรียบง่าย */}
          <a className="btn btn-ghost text-purple-600 hover:bg-purple-50 rounded-full px-6" href="/login">
            Login
          </a>
          {/* ปุ่ม Register สีม่วงขาว */}
          <a 
            className="btn bg-purple-600 hover:bg-purple-700 text-white border-none rounded-full px-6 shadow-lg shadow-purple-100" 
            href="/register"
          >
            Register
          </a>
        </div>
      )}
    </div>
  );
};

export default Header;