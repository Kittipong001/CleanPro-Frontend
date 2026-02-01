import { useState, useEffect } from 'react';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import api from '../services/api';
import Swal from 'sweetalert2';

const AdminPage = () => {
    const [activeTab, setActiveTab] = useState('services'); // 'services' or 'bookings'

    // Services State
    const [services, setServices] = useState([]);
    const [form, setForm] = useState({ name: '', price: '', image: '' }); // image here will hold preview or primitive value if needed, but file is separate usually
    const [file, setFile] = useState(null); // New state for file
    const [description, setDescription] = useState('');
    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState(null);

    // Bookings State
    const [bookings, setBookings] = useState([]);

    const fetchData = async () => {
        try {
            if (activeTab === 'services') {
                const res = await api.get('/services');
                setServices(res.data);
            } else {
                const res = await api.get('/bookings/all');
                setBookings(res.data);
            }
        } catch (error) {
            console.error("Failed to load data");
        }
    };

    useEffect(() => {
        fetchData();
    }, [activeTab]);

    // --- Service Handlers ---
    const handleServiceChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    // Handle File Change
    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
    };

    const handleServiceSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append('name', form.name);
        formData.append('price', form.price);
        formData.append('description', description);
        if (file) {
            formData.append('image', file);
        } else if (form.image && isEditing) {
            formData.append('image', form.image); // Keep existing URL if no new file
        }

        try {
            if (isEditing) {
                await api.put(`/services/${editId}`, formData, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                Swal.fire('อัปเดตแล้ว!', 'แก้ไขบริการสำเร็จ', 'success');
            } else {
                await api.post('/services', formData, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                Swal.fire('สำเร็จ', 'เพิ่มบริการใหม่เรียบร้อยแล้ว!', 'success');
            }
            setForm({ name: '', price: '', image: '' });
            setFile(null);
            setDescription('');
            setIsEditing(false);
            setEditId(null);
            // Reset file input manually if needed
            document.getElementById('fileInput').value = "";
            fetchData();
        } catch (error) {
            Swal.fire('ข้อผิดพลาด', error.response?.data?.message || 'การทำงานล้มเหลว', 'error');
        }
    };

    const handleEditService = (service) => {
        setForm({ name: service.name, price: service.price, image: service.image });
        setDescription(service.description);
        setFile(null); // Reset file on clean edit start
        setIsEditing(true);
        setEditId(service._id);
        window.scrollTo(0, 0);
    };

    const handleDeleteService = async (id) => {
        const result = await Swal.fire({
            title: 'ลบบริการนี้?', text: "ไม่สามารถกู้คืนได้!", icon: 'warning', showCancelButton: true, confirmButtonColor: '#d33', confirmButtonText: 'ลบเลย', cancelButtonText: 'ยกเลิก'
        });
        if (result.isConfirmed) {
            try {
                await api.delete(`/services/${id}`);
                Swal.fire('ลบแล้ว!', 'บริการถูกลบออกจากระบบ', 'success');
                fetchData();
            } catch (error) {
                Swal.fire('ข้อผิดพลาด', 'ลบไม่สำเร็จ', 'error');
            }
        }
    };

    // --- Booking Handlers ---
    const handleStatusChange = async (id, newStatus) => {
        try {
            await api.put(`/bookings/${id}`, { status: newStatus });
            Swal.fire('อัปเดต', `เปลี่ยนสถานะเป็น ${newStatus} แล้ว`, 'success');
            fetchData();
        } catch (error) {
            Swal.fire('ข้อผิดพลาด', 'เปลี่ยนสถานะไม่สำเร็จ', 'error');
        }
    };

    const handleDeleteBooking = async (id) => {
        const result = await Swal.fire({
            title: 'ลบการจองนี้?', text: "ไม่สามารถกู้คืนได้!", icon: 'warning', showCancelButton: true, confirmButtonColor: '#d33', confirmButtonText: 'ลบเลย', cancelButtonText: 'ยกเลิก'
        });
        if (result.isConfirmed) {
            try {
                await api.delete(`/bookings/${id}`);
                Swal.fire('ลบแล้ว!', 'ข้อมูลการจองถูกลบแล้ว', 'success');
                fetchData();
            } catch (error) {
                Swal.fire('ข้อผิดพลาด', 'ลบไม่สำเร็จ', 'error');
            }
        }
    };

    return (
        <div className="container mx-auto p-4 max-w-6xl">
            <h2 className="text-4xl font-bold mb-6 text-center text-primary drop-shadow-sm">แดชบอร์ดผู้ดูแลระบบ</h2>

            {/* Tabs */}
            <div role="tablist" className="tabs tabs-boxed mb-8 bg-base-200 p-2">
                <a role="tab" className={`tab tab-lg ${activeTab === 'services' ? 'tab-active' : ''}`} onClick={() => setActiveTab('services')}>จัดการบริการ</a>
                <a role="tab" className={`tab tab-lg ${activeTab === 'bookings' ? 'tab-active' : ''}`} onClick={() => setActiveTab('bookings')}>จัดการการจอง</a>
            </div>

            {activeTab === 'services' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Service Form */}
                    <div className="lg:col-span-1">
                        <div className="card bg-base-100 shadow-xl border border-base-200 sticky top-24">
                            <div className="card-body">
                                <h3 className="card-title text-2xl mb-4">{isEditing ? 'แก้ไขบริการ' : 'เพิ่มบริการใหม่'}</h3>
                                <form onSubmit={handleServiceSubmit}>
                                    <div className="form-control mb-2">
                                        <label className="label font-semibold">ชื่อบริการ</label>
                                        <input type="text" name="name" className="input input-bordered" value={form.name} onChange={handleServiceChange} required />
                                    </div>
                                    <div className="form-control mb-2">
                                        <label className="label font-semibold">ราคา ($)</label>
                                        <input type="number" name="price" className="input input-bordered" value={form.price} onChange={handleServiceChange} required />
                                    </div>
                                    <div className="form-control mb-2">
                                        <label className="label font-semibold">รูปภาพบริการ</label>
                                        <input type="file" id="fileInput" className="file-input file-input-bordered w-full" onChange={handleFileChange} accept="image/*" />
                                        {isEditing && form.image && !file && (
                                            <div className="mt-2">
                                                <p className="text-xs text-slate-500 mb-1">รูปภาพปัจจุบัน:</p>
                                                <img src={form.image} alt="Current" className="h-20 rounded-lg border border-slate-200" />
                                            </div>
                                        )}
                                    </div>
                                    <div className="form-control mb-4">
                                        <label className="label font-semibold">รายละเอียด</label>
                                        <div className="bg-white text-black rounded-lg overflow-hidden h-48">
                                            <ReactQuill theme="snow" value={description} onChange={setDescription} className="h-36" />
                                        </div>
                                    </div>
                                    <div className="form-control mt-4 gap-2">
                                        <button type="submit" className={`btn ${isEditing ? 'btn-warning' : 'btn-primary'} w-full`}>
                                            {isEditing ? 'อัปเดตข้อมูล' : 'เพิ่มบริการ'}
                                        </button>
                                        {isEditing && <button type="button" className="btn btn-ghost w-full" onClick={() => { setIsEditing(false); setForm({ name: '', price: '', image: '' }); setDescription(''); }}>ยกเลิก</button>}
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                    {/* Service List */}
                    <div className="lg:col-span-2">
                        <div className="card bg-base-100 shadow-xl border border-base-200">
                            <div className="card-body">
                                <h3 className="card-title text-2xl mb-4">บริการทั้งหมด</h3>
                                <div className="overflow-x-auto">
                                    <table className="table table-zebra w-full">
                                        <thead><tr className="bg-neutral text-neutral-content"><th>รูป</th><th>ชื่อ</th><th>ราคา</th><th>จัดการ</th></tr></thead>
                                        <tbody>
                                            {services.map((s) => (
                                                <tr key={s._id}>
                                                    <td><div className="avatar"><div className="w-10 rounded"><img src={s.image} /></div></div></td>
                                                    <td className="font-bold">{s.name}</td>
                                                    <td>${s.price}</td>
                                                    <td>
                                                        <button className="btn btn-sm btn-info mr-2" onClick={() => handleEditService(s)}>แก้ไข</button>
                                                        <button className="btn btn-sm btn-error" onClick={() => handleDeleteService(s._id)}>ลบ</button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'bookings' && (
                <div className="card bg-base-100 shadow-xl border border-base-200">
                    <div className="card-body">
                        <h3 className="card-title text-2xl mb-4">รายการจองทั้งหมด</h3>
                        <div className="overflow-x-auto">
                            <table className="table table-zebra w-full">
                                <thead>
                                    <tr className="bg-neutral text-neutral-content">
                                        <th>ผู้ใช้</th>
                                        <th>บริการ</th>
                                        <th>วัน/เวลา</th>
                                        <th>สถานะ</th>
                                        <th>จัดการ</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {bookings.map((b) => (
                                        <tr key={b._id}>
                                            <td>
                                                <div className="font-bold">{b.user?.username || 'Unknown'}</div>
                                                <div className="text-xs opacity-50">{b.user?.email}</div>
                                            </td>
                                            <td>{b.service?.name}</td>
                                            <td>
                                                <div>{new Date(b.date).toLocaleDateString('th-TH')}</div>
                                                <div className="text-xs">{b.time}</div>
                                            </td>
                                            <td>
                                                <select
                                                    className={`select select-bordered select-sm w-full max-w-xs ${b.status === 'confirmed' ? 'select-success' : b.status === 'pending' ? 'select-warning' : 'select-neutral'}`}
                                                    value={b.status}
                                                    onChange={(e) => handleStatusChange(b._id, e.target.value)}
                                                >
                                                    <option value="pending">รอดำเนินการ</option>
                                                    <option value="confirmed">ยืนยันแล้ว</option>
                                                    <option value="completed">เสร็จสิ้น</option>
                                                </select>
                                            </td>
                                            <td>
                                                <button className="btn btn-sm btn-error" onClick={() => handleDeleteBooking(b._id)}>ลบ</button>
                                            </td>
                                        </tr>
                                    ))}
                                    {bookings.length === 0 && <tr><td colSpan="5" className="text-center">ไม่พบรายการจอง</td></tr>}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminPage;
