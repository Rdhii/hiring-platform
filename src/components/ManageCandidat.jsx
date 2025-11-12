import { useState } from "react";

const dummyCandidates = [
  {
    id: 1,
    name: "Aurelie Yukko",
    email: "aurelieyukko@yahoo.com",
    phone: "082120098766",
    birthDate: "30 January 2001",
    domicile: "Jakarta",
    gender: "Female",
    linkedin: "https://www.linkedin.com/in/aurelieyukko",
  },
  {
    id: 2,
    name: "Ditoye Hendyawan",
    email: "ditoyehendyawan@yahoo.com",
    phone: "081184108678",
    birthDate: "30 January 2001",
    domicile: "Jakarta",
    gender: "Male",
    linkedin: "https://www.linkedin.com/in/ditoyehendyawan",
  },
  {
    id: 3,
    name: "Mira Workman",
    email: "miraworkman@yahoo.com",
    phone: "08167207108",
    birthDate: "30 January 2001",
    domicile: "Jakarta",
    gender: "Female",
    linkedin: "https://www.linkedin.com/in/miraworkman",
  },
];

const ManageCandidates = () => {
  const [candidates] = useState(dummyCandidates);
  const [selected, setSelected] = useState([]);

  const handleSelect = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section className="h-dvh flex flex-col bg-gray-50">
      {/* Header */}
      <div className="flex justify-between items-center p-4 border-b bg-white">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <span className="font-medium text-gray-900">Job List</span>
          <span>{">"}</span>
          <span className="text-gray-500">Manage Candidate</span>
        </div>
        <button className="text-sm font-semibold bg-teal-600 text-white px-4 py-2 rounded hover:bg-teal-700 transition">
          Back to Job List
        </button>
      </div>

      {/* Title */}
      <div className="p-6 pb-2">
        <h1 className="text-lg font-semibold">Front End Developer</h1>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-auto p-6 pt-2">
        {candidates.length > 0 ? (
          <table className="w-full border-collapse rounded-lg overflow-hidden shadow-sm bg-white">
            <thead className="bg-gray-100 text-sm text-gray-700">
              <tr>
                <th className="p-3 text-left w-10">
                  <input
                    type="checkbox"
                    onChange={(e) =>
                      setSelected(
                        e.target.checked ? candidates.map((c) => c.id) : []
                      )
                    }
                    checked={selected.length === candidates.length}
                  />
                </th>
                <th className="p-3 text-left">Nama Lengkap</th>
                <th className="p-3 text-left">Email Address</th>
                <th className="p-3 text-left">Phone Number</th>
                <th className="p-3 text-left">Date of Birth</th>
                <th className="p-3 text-left">Domicile</th>
                <th className="p-3 text-left">Gender</th>
                <th className="p-3 text-left">LinkedIn</th>
              </tr>
            </thead>
            <tbody className="text-sm text-gray-700">
              {candidates.map((c) => (
                <tr
                  key={c.id}
                  className="border-t hover:bg-gray-50 transition-colors"
                >
                  <td className="p-3">
                    <input
                      type="checkbox"
                      checked={selected.includes(c.id)}
                      onChange={() => handleSelect(c.id)}
                    />
                  </td>
                  <td className="p-3">{c.name}</td>
                  <td className="p-3">{c.email}</td>
                  <td className="p-3">{c.phone}</td>
                  <td className="p-3">{c.birthDate}</td>
                  <td className="p-3">{c.domicile}</td>
                  <td className="p-3">{c.gender}</td>
                  <td className="p-3 text-teal-600 underline">
                    <a href={c.linkedin} target="_blank" rel="noreferrer">
                      {c.linkedin.slice(0, 35)}...
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="flex items-center justify-center h-full text-gray-500">
            No candidates found.
          </div>
        )}
      </div>
    </section>
  );
};

export default ManageCandidates;
