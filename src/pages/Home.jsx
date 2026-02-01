import { useEffect, useState } from 'react';
import api from '../services/api';
import ServiceCard from '../components/ServiceCard';

const Home = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await api.get('/services');
        setServices(res.data);
      } catch (error) {
        console.error("Failed to fetch services", error);
      } finally {
        setLoading(false);
      }
    };
    fetchServices();
  }, []);

  return (
    <div className="relative min-h-[90vh] flex flex-col justify-center overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-teal-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-amber-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-emerald-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

      <div className="container mx-auto px-4 z-10 grid lg:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <div className="text-center lg:text-left space-y-6">
          <div className="badge badge-secondary badge-lg badge-outline gap-2 p-4 font-semibold">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
            อันดับ 1 บริการทำความสะอาด
          </div>
          <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-slate-800 leading-tight">
            เปลี่ยนบ้านให้ <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-emerald-500">สะอาดใส</span> <br />
            ในพริบตาเดียว
          </h1>
          <p className="text-xl text-slate-600 max-w-lg mx-auto lg:mx-0 leading-relaxed">
            สัมผัสความสะอาดระดับพรีเมียมโดยผู้เชี่ยวชาญที่คุณไว้ใจได้ จองง่าย ปลอดภัย พร้อมให้บริการทันที
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
            <button className="btn btn-primary rounded-full px-8 text-lg shadow-lg shadow-teal-500/30 hover:shadow-teal-500/50 border-none bg-gradient-to-r from-teal-600 to-emerald-500 text-white">
              จองบริการเลย
            </button>
            <button className="btn btn-outline btn-primary rounded-full px-8 text-lg hover:bg-teal-50">
              ดูรายละเอียด
            </button>
          </div>
          <div className="pt-8 flex items-center justify-center lg:justify-start gap-4 text-sm font-medium text-slate-500">
            <div className="flex -space-x-2">
              <div className="w-8 h-8 rounded-full bg-slate-200 border-2 border-white"></div>
              <div className="w-8 h-8 rounded-full bg-slate-300 border-2 border-white"></div>
              <div className="w-8 h-8 rounded-full bg-slate-400 border-2 border-white"></div>
            </div>
            <p>ลูกค้ากว่า 10,000+ รายไว้วางใจ</p>
          </div>
        </div>

        {/* Hero Image */}
        <div className="relative hidden lg:block">
          <div className="absolute inset-0 bg-gradient-to-tr from-teal-600 to-emerald-500 rounded-[3rem] rotate-6 opacity-20 blur-lg"></div>
          <img
            src="https://images.unsplash.com/photo-1581578731117-104f2a412727?q=80&w=2070&auto=format&fit=crop"
            alt="Professional Cleaning"
            className="relative rounded-[2.5rem] shadow-2xl border-4 border-white/50 w-full object-cover transform hover:scale-[1.01] transition-transform duration-500"
          />
          {/* Floating Badge */}
          <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-4 animate-bounce-slow">
            <div className="bg-green-100 p-3 rounded-full text-green-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <div>
              <p className="font-bold text-slate-800">รับประกันความพึงพอใจ</p>
              <p className="text-xs text-slate-500">100% Satisfaction Guarantee</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-24 mb-12">
        <h2 className="text-4xl font-bold text-center mb-12 text-slate-800">บริการของเรา</h2>

        {loading ? (
          <div className="flex justify-center"><span className="loading loading-spinner loading-lg text-primary"></span></div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map(service => (
              <ServiceCard key={service._id} service={service} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;