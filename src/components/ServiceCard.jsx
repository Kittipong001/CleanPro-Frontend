import { Link } from 'react-router';

const ServiceCard = ({ service }) => {
    return (
        <div className="card w-full bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-slate-100/50 rounded-3xl overflow-hidden group">
            <figure className="h-56 overflow-hidden relative">
                <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-slate-900/0 transition-colors duration-300 z-10"></div>
                <img src={service.image} alt={service.name} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute top-4 right-4 z-20">
                    <span className="badge badge-secondary badge-lg shadow-lg font-bold px-4 py-3">${service.price}</span>
                </div>
            </figure>
            <div className="card-body p-6">
                <h2 className="card-title text-slate-800 text-xl font-bold group-hover:text-teal-600 transition-colors">
                    {service.name}
                </h2>
                <p className="text-slate-500 text-sm line-clamp-2">
                    {/* Description placeholder if not available in prop, or just price repetition context */}
                    บริการทำความสะอาดครบวงจร โดยทีมงานมืออาชีพ รับประกันความพึงพอใจ
                </p>
                <div className="card-actions justify-end mt-4">
                    <Link to={`/service/${service._id}`} className="btn btn-outline btn-primary w-full rounded-xl hover:shadow-lg transition-all font-semibold border-2">
                        ดูรายละเอียด
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ServiceCard;
