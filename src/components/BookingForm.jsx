import { useState } from 'react';
import Swal from 'sweetalert2';
import api from '../services/api';
import { useNavigate } from 'react-router';

const BookingForm = ({ serviceId, serviceName }) => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        date: '',
        time: '',
        address: '',
        phone: ''
    });
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!formData.date || !formData.time || !formData.address || !formData.phone) {
            setError('กรุณากรอกข้อมูลให้ครบทุกช่อง');
            return;
        }

        try {
            await api.post('/bookings', {
                serviceId,
                ...formData
            });
            Swal.fire({ icon: 'success', title: 'จองสำเร็จ!', text: `คุณได้ทำการจองบริการ ${serviceName} เรียบร้อยแล้ว` });
            navigate('/booking'); // Redirect to My Bookings
        } catch (err) {
            console.error(err);
            Swal.fire({ icon: 'error', title: 'การจองล้มเหลว', text: err.response?.data?.message || 'เกิดข้อผิดพลาดบางอย่าง' });
        }
    };

    return (
        <form onSubmit={handleSubmit} className="card-body p-0">
            {/* Progress Steps Visual (Static for now as it's a simple form) */}
            <div className="w-full mb-8">
                <ul className="steps w-full">
                    <li className="step step-primary">เลือกบริการ</li>
                    <li className="step step-primary">กรอกข้อมูล</li>
                    <li className="step">ยืนยัน</li>
                </ul>
            </div>

            {error && <div className="alert alert-error text-white shadow-lg mb-6 rounded-xl flex items-center gap-2"><svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg><span>{error}</span></div>}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="form-control">
                    <label className="label">
                        <span className="label-text font-semibold text-slate-600">วันที่ต้องการรับบริการ</span>
                    </label>
                    <input type="date" name="date" className="input input-bordered focus:ring-2 focus:ring-teal-500 focus:border-transparent rounded-xl bg-slate-50 border-slate-200 w-full transition-all" onChange={handleChange} required />
                </div>
                <div className="form-control">
                    <label className="label">
                        <span className="label-text font-semibold text-slate-600">เวลา</span>
                    </label>
                    <input type="time" name="time" className="input input-bordered focus:ring-2 focus:ring-teal-500 focus:border-transparent rounded-xl bg-slate-50 border-slate-200 w-full transition-all" onChange={handleChange} required />
                </div>
                <div className="form-control md:col-span-2">
                    <label className="label">
                        <span className="label-text font-semibold text-slate-600">ที่อยู่</span>
                    </label>
                    <textarea name="address" className="textarea textarea-bordered focus:ring-2 focus:ring-teal-500 focus:border-transparent rounded-xl bg-slate-50 border-slate-200 h-24 transition-all" placeholder="บ้านเลขที่, ถนน, แขวง/ตำบล, เขต/อำเภอ..." onChange={handleChange} required></textarea>
                </div>
                <div className="form-control md:col-span-2">
                    <label className="label">
                        <span className="label-text font-semibold text-slate-600">เบอร์โทรศัพท์</span>
                    </label>
                    <input type="tel" name="phone" className="input input-bordered focus:ring-2 focus:ring-teal-500 focus:border-transparent rounded-xl bg-slate-50 border-slate-200 w-full transition-all" placeholder="08xxxxxxxx" onChange={handleChange} required />
                </div>
            </div>

            <div className="form-control mt-8">
                <button type="submit" className="btn btn-primary w-full rounded-xl text-lg shadow-lg shadow-teal-500/30 hover:shadow-teal-500/50 border-none bg-gradient-to-r from-teal-600 to-emerald-500 text-white transform hover:scale-[1.01] transition-all">
                    ยืนยันการจอง
                </button>
            </div>
        </form>
    );
};

export default BookingForm;
