import { Link } from 'react-router';
import { useEffect, useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const BookingPage = () => {
    const { user } = useAuth();
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBookings = async () => {
            if (!user?.id) return; // Wait for user
            try {
                // Using the new endpoint: GET /api/bookings/:userId
                const res = await api.get(`/bookings/${user.id}`);
                setBookings(res.data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchBookings();
    }, [user]);

    if (loading) return <div className="text-center p-10"><span className="loading loading-spinner loading-lg"></span></div>;

    return (
        <div className="container mx-auto p-4 max-w-6xl mt-8">
            <h2 className="text-4xl font-extrabold mb-8 text-center text-slate-800">
                ประวัติการจอง <span className="text-teal-600">ของฉัน</span>
            </h2>
            {bookings.length === 0 ? (
                <div className="text-center py-20 bg-white/50 backdrop-blur-md rounded-3xl shadow-xl border border-white">
                    <div className="max-w-md mx-auto">
                        <div className="w-24 h-24 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-6 text-teal-600">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                        </div>
                        <h3 className="text-2xl font-bold text-slate-800 mb-2">ยังไม่มีประวัติการจอง</h3>
                        <p className="text-slate-500 mb-8">คุณยังไม่ได้จองบริการใดๆ กับเรา เริ่มต้นจองเพื่อสัมผัสความสะอาดได้เลย</p>
                        <Link to="/" className="btn btn-primary rounded-full px-8 shadow-lg bg-gradient-to-r from-teal-600 to-emerald-500 text-white border-none">จองบริการใหม่</Link>
                    </div>
                </div>
            ) : (
                <>
                    <div className="flex justify-end mb-8">
                        <Link to="/" className="btn btn-outline btn-primary rounded-full gap-2 hover:bg-teal-50">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
                            จองบริการเพิ่ม
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {bookings.map(booking => (
                            <div key={booking._id} className="card bg-base-100/90 backdrop-blur shadow-xl hover:shadow-2xl transition-all duration-300 border border-slate-100 rounded-3xl overflow-hidden group">
                                <div className="card-body p-6">
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="flex items-center gap-3">
                                            <div className="avatar">
                                                <div className="mask mask-squircle w-12 h-12 bg-slate-100">
                                                    <img src={booking.service?.image || 'https://via.placeholder.com/150'} alt="Service" />
                                                </div>
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-lg text-slate-800">{booking.service?.name || 'บริการที่ไม่พบ'}</h3>
                                                <p className="text-teal-600 font-bold">${booking.service?.price || '-'}</p>
                                            </div>
                                        </div>
                                        <div className={`badge ${booking.status === 'confirmed' ? 'badge-success text-white' : booking.status === 'pending' ? 'badge-warning text-white' : 'badge-neutral'} badge-lg capitalize shadow-md`}>
                                            {booking.status}
                                        </div>
                                    </div>

                                    <div className="space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                                        <div className="flex items-center gap-3 text-slate-600">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-teal-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                            <span className="font-medium">{new Date(booking.date).toLocaleDateString('th-TH', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                                        </div>
                                        <div className="flex items-center gap-3 text-slate-600">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-teal-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                            <span>{booking.time} น.</span>
                                        </div>
                                        <div className="flex items-start gap-3 text-slate-600">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-teal-500 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                            <span className="text-sm leading-tight line-clamp-2">{booking.address}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};

export default BookingPage;
