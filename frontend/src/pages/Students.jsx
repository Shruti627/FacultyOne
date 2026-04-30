import { useEffect, useState } from "react";
import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} from "../services/studentService";

const Students = () => {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: "", roll: "", branch: "" });
  const [editingId, setEditingId] = useState(null);

  const fetchStudents = async () => {
    const res = await getStudents();
    setStudents(res.data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await updateStudent(editingId, form);
      setEditingId(null);
    } else {
      await addStudent(form);
    }
    setForm({ name: "", roll: "", branch: "" });
    fetchStudents();
  };

  const handleEdit = (student) => {
    setEditingId(student._id);
    setForm({ name: student.name, roll: student.roll, branch: student.branch });
  };

  const handleDelete = async (id) => {
    await deleteStudent(id);
    fetchStudents();
  };

  return (
    <div className="bg-[#102726]/80 backdrop-blur-md rounded-3xl p-6 shadow-2xl transition-all">

      <h1 className="text-3xl font-bold text-[#facc15] mb-6">Students</h1>

      {/* Add / Edit Form */}
      <form onSubmit={handleSubmit} className="mb-6 flex flex-col md:flex-row gap-3">
        <input
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="p-3 rounded-xl border border-slate-600 bg-[#0f2f2a] focus:border-[#22d3ee] focus:ring-1 focus:ring-[#22d3ee] outline-none transition flex-1"
          required
        />
        <input
          type="text"
          placeholder="Roll"
          value={form.roll}
          onChange={(e) => setForm({ ...form, roll: e.target.value })}
          className="p-3 rounded-xl border border-slate-600 bg-[#0f2f2a] focus:border-[#22d3ee] focus:ring-1 focus:ring-[#22d3ee] outline-none transition flex-1"
          required
        />
        <input
          type="text"
          placeholder="Branch"
          value={form.branch}
          onChange={(e) => setForm({ ...form, branch: e.target.value })}
          className="p-3 rounded-xl border border-slate-600 bg-[#0f2f2a] focus:border-[#22d3ee] focus:ring-1 focus:ring-[#22d3ee] outline-none transition flex-1"
          required
        />
        <button
          type="submit"
          className="bg-[#facc15] text-black font-semibold p-3 rounded-xl hover:bg-yellow-400 hover:shadow-lg transition"
        >
          {editingId ? "Update" : "Add"}
        </button>
      </form>

      {/* Students Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-600">
              <th className="py-3 px-4 text-slate-300">Name</th>
              <th className="py-3 px-4 text-slate-300">Roll</th>
              <th className="py-3 px-4 text-slate-300">Branch</th>
              <th className="py-3 px-4 text-slate-300">Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr
                key={s._id}
                className="hover:bg-[#0f2f2a]/50 transition-colors"
              >
                <td className="py-3 px-4">{s.name}</td>
                <td className="py-3 px-4">{s.roll}</td>
                <td className="py-3 px-4">{s.branch}</td>
                <td className="py-3 px-4 flex gap-2">
                  <button
                    onClick={() => handleEdit(s)}
                    className="bg-[#facc15]/80 hover:bg-yellow-400 text-black font-semibold py-1 px-3 rounded transition"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(s._id)}
                    className="bg-red-600 hover:bg-red-500 text-white font-semibold py-1 px-3 rounded transition"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default Students;
