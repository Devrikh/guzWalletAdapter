export default function ActionCard({ icon, title, desc, onClick }) {
  return (
    <div
      onClick={onClick}
      className="max-w-80 bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-lg hover:-translate-y-1 hover:border-gray-200 transition cursor-pointer"
    >
      <div className="block md:flex justify-items-center items-center text-center  gap-3 ">
        <div className="w-8 mb-2 md:mb-0 h-8 bg-gray-100 rounded-lg flex items-center justify-center group-hover:bg-purple-500 transition">
          {icon}
        </div>
        <h3 className="text-base  font-medium text-gray-900">{title}</h3>
      </div>
      {/* <p className="text-sm text-gray-500 leading-relaxed">{desc}</p> */}
    </div>
  );
}
