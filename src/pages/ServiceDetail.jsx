import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import api from '../services/api';
import BookingForm from '../components/BookingForm'; // Reuse or Modal? User said "Booking Page/Modal". I'll put a button to open modal or redirect.
// Request said "Book This Service" button opens the Booking Page/Modal.
// And Step 4 says "BookingForm.jsx".
// Step 5 says Create `BookingPage.jsx`.
// I will just make it navigate to a BookingPage or show a Modal. Let's use a Modal here for better UX as implied by "Modal" option.
// Or just navigate to `/booking` and pass state.
// Actually, I'll make a Modal inside this page using DaisyUI modal.

const ServiceDetail = () => {
    const { id } = useParams();
    const [service, setService] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchService = async () => {
            try {
                const res = await api.get(`/services/${id}`);
                setService(res.data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchService();
    }, [id]);

    if (loading) return <div className="text-center p-10"><span className="loading loading-spinner loading-lg"></span></div>;
    if (!service) return <div className="text-center p-10">ไม่พบบริการนี้</div>;

    return (
        <div className="container mx-auto max-w-4xl p-4">
            <div className="card lg:card-side bg-base-100 shadow-xl overflow-hidden">
                <figure className="lg:w-1/2">
                    <img src={service.image} alt={service.name} className="w-full h-full object-cover" />
                </figure>
                <div className="card-body lg:w-1/2">
                    <h2 className="card-title text-3xl font-bold text-primary">{service.name}</h2>
                    <p className="text-2xl font-semibold text-secondary my-2">${service.price}</p>

                    <div className="divider">รายละเอียด</div>
                    <div className="prose" dangerouslySetInnerHTML={{ __html: service.description }} />

                    <div className="card-actions justify-end mt-6">
                        <button className="btn btn-primary btn-wide" onClick={() => document.getElementById('booking_modal').showModal()}>
                            จองบริการนี้
                        </button>
                    </div>
                </div>
            </div>

            {/* Booking Modal */}
            <dialog id="booking_modal" className="modal modal-bottom sm:modal-middle">
                <div className="modal-box">
                    <h3 className="font-bold text-lg">จองบริการ {service.name}</h3>
                    <p className="py-4">กรุณากรอกข้อมูลด้านล่างให้ครบถ้วน</p>
                    <BookingForm serviceId={service._id} serviceName={service.name} />
                    <div className="modal-action">
                        <form method="dialog">
                            <button className="btn">ปิด</button>
                        </form>
                    </div>
                </div>
            </dialog>
        </div>
    );
};

export default ServiceDetail;
