import React from "react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    // ปรับพื้นหลังเป็นขาวโปร่งแสง และขอบบนเป็นสีม่วงอ่อนจางๆ
    <footer className="footer footer-center bg-white/80 backdrop-blur-lg text-slate-600 p-10 border-t border-purple-50">
      <aside className="space-y-4">
        {/* โลโก้คุมโทน Gradient ม่วง-น้ำเงิน */}
        <div className="flex items-center justify-center gap-2 text-2xl font-bold">
          <span className="text-3xl filter drop-shadow-sm">📝</span>
          <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
            SE NPRU Blog
          </span>
        </div>
        <p className="text-slate-400 max-w-md mx-auto leading-relaxed">
          A platform for sharing knowledge and ideas. <br />
          Created with ❤️ by Software Engineering students at NPRU.
        </p>
      </aside>

      <nav>
        {/* ปรับสี Link เมื่อ Hover ให้เป็นสีม่วง */}
        <div className="grid grid-flow-col gap-8">
          <a href="/" className="link link-hover text-slate-500 hover:text-purple-600 font-medium transition-colors">
            Home
          </a>
          <a href="/create" className="link link-hover text-slate-500 hover:text-purple-600 font-medium transition-colors">
            Create Post
          </a>
          <a href="/about" className="link link-hover text-slate-500 hover:text-purple-600 font-medium transition-colors">
            About Us
          </a>
        </div>
      </nav>

      <nav>
        {/* Social Icons ปรับให้เป็นวงกลมสีม่วงอ่อนเมื่อ Hover */}
        <div className="grid grid-flow-col gap-4">
          <a 
            className="btn btn-ghost btn-circle hover:bg-purple-50 hover:text-purple-600 transition-all shadow-sm bg-white border border-slate-100" 
            href="https://github.com" 
            target="_blank" 
            rel="noreferrer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
          </a>
          <a 
            className="btn btn-ghost btn-circle hover:bg-purple-50 hover:text-purple-600 transition-all shadow-sm bg-white border border-slate-100" 
            href="https://facebook.com" 
            target="_blank" 
            rel="noreferrer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
            </svg>
          </a>
        </div>
      </nav>

      <aside className="pt-4">
        <p className="text-slate-400 text-xs tracking-widest uppercase font-medium">
          Copyright © {currentYear} — <span className="text-purple-300">SE NPRU</span>
        </p>
      </aside>
    </footer>
  );
};

export default Footer;