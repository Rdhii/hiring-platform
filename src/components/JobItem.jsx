const JobItem = ({ job }) => {
  const { status, startedOn, title, salaryRange, cta } = job;

  // Warna badge berdasarkan status
  const badgeStyle =
    {
      Active: "bg-green-100 text-green-700",
      Inactive: "bg-red-100 text-red-700",
      Draft: "bg-yellow-100 text-yellow-700",
    }[status] || "bg-gray-100 text-gray-700";

  return (
    <div className="flex justify-between items-center w-full rounded-xl border border-neutral-200 bg-white p-5 shadow-sm hover:shadow-md transition-all">
      {/* Kiri: Info pekerjaan */}
      <div className="flex flex-col gap-2">
        {/* Status dan tanggal mulai */}
        <div className="flex items-center gap-2 text-xs">
          <span className={`px-2 py-1 rounded-md font-medium ${badgeStyle}`}>
            {status}
          </span>
          <span className="text-gray-500">started on {startedOn}</span>
        </div>

        {/* Judul pekerjaan */}
        <h3 className="text-base font-semibold text-gray-900">{title}</h3>

        {/* Rentang gaji */}
        <p className="text-sm text-gray-600">{salaryRange}</p>
      </div>

      {/* Kanan: Tombol aksi */}
      <button className="py-1.5 px-4 text-sm font-semibold rounded-md bg-[#01959F] text-white hover:bg-[#00859F] transition-colors">
        {cta}
      </button>
    </div>
  );
};

export default JobItem;
