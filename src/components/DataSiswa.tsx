import React, { useState, useEffect, useMemo } from "react";
import { supabase } from "../supabaseConfig";
import type { Siswa } from "../supabaseConfig";
import { Plus, Edit2, Trash2, Save, X, Download, Search } from "lucide-react";
import "./DataSiswa.css";

export default function DataSiswa() {
  const [siswa, setSiswa] = useState<Siswa[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Siswa>({
    nama: "",
    nis: "",
    kelas: "",
  });
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    fetchSiswa();
  }, []);

  const fetchSiswa = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from("siswa")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setSiswa(data || []);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  // Search filter
  const filteredSiswa = useMemo(() => {
    return siswa.filter(
      (s) =>
        s.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.nis.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.kelas.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [siswa, searchTerm]);

  // Pagination
  const totalPages = Math.ceil(filteredSiswa.length / pageSize);
  const startIdx = (currentPage - 1) * pageSize;
  const endIdx = startIdx + pageSize;
  const paginatedSiswa = filteredSiswa.slice(startIdx, endIdx);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      if (!formData.nama || !formData.nis || !formData.kelas) {
        setError("Semua field harus diisi");
        return;
      }

      if (editId) {
        const { error } = await supabase
          .from("siswa")
          .update(formData)
          .eq("id", editId);

        if (error) throw error;
      } else {
        const { error } = await supabase.from("siswa").insert([formData]);

        if (error) throw error;
      }

      setFormData({ nama: "", nis: "", kelas: "" });
      setEditId(null);
      setShowModal(false);
      setCurrentPage(1);
      fetchSiswa();
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      }
    }
  };

  const handleEdit = (item: Siswa) => {
    setFormData(item);
    setEditId(item.id || null);
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Apakah Anda yakin ingin menghapus?")) return;

    try {
      const { error } = await supabase.from("siswa").delete().eq("id", id);

      if (error) throw error;
      fetchSiswa();
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      }
    }
  };

  const handleReset = () => {
    setFormData({ nama: "", nis: "", kelas: "" });
    setEditId(null);
    setShowModal(false);
  };

  // Export to Excel
  const handleExportExcel = async () => {
    try {
      setExporting(true);

      // Create CSV content
      const headers = ["No", "Nama", "NIS", "Kelas", "Dibuat"];
      const rows = filteredSiswa.map((item, idx) => [
        idx + 1,
        item.nama,
        item.nis,
        item.kelas,
        new Date(item.created_at || "").toLocaleDateString("id-ID"),
      ]);

      // Create CSV string
      let csv = headers.join(",") + "\n";
      rows.forEach((row) => {
        csv += row.map((cell) => `"${cell}"`).join(",") + "\n";
      });

      // Create blob and download
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const link = document.createElement("a");
      const url = URL.createObjectURL(blob);
      link.setAttribute("href", url);
      link.setAttribute("download", `data_siswa_${new Date().getTime()}.csv`);
      link.style.visibility = "hidden";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      }
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="data-siswa">
      <div className="siswa-header">
        <h2>📚 Data Siswa</h2>
        <div className="header-actions">
          <button className="btn-primary" onClick={() => setShowModal(true)}>
            <Plus size={20} />
            Tambah Siswa
          </button>
          <button
            className="btn-export"
            onClick={handleExportExcel}
            disabled={exporting || filteredSiswa.length === 0}
          >
            <Download size={20} />
            {exporting ? "Mengekspor..." : "Export Excel"}
          </button>
        </div>
      </div>

      {error && <div className="alert-error">{error}</div>}

      {/* Search Box */}
      <div className="search-box">
        <Search size={20} className="search-icon" />
        <input
          type="text"
          placeholder="Cari nama, NIS, atau kelas..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1);
          }}
          className="search-input"
        />
        {searchTerm && (
          <button
            className="clear-search"
            onClick={() => {
              setSearchTerm("");
              setCurrentPage(1);
            }}
          >
            <X size={18} />
          </button>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>{editId ? "Edit Siswa" : "Tambah Siswa Baru"}</h3>
              <button className="modal-close" onClick={handleReset}>
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="modal-body">
              <div className="form-row">
                <div className="form-col">
                  <label>Nama Siswa</label>
                  <input
                    type="text"
                    value={formData.nama}
                    onChange={(e) =>
                      setFormData({ ...formData, nama: e.target.value })
                    }
                    placeholder="Masukkan nama siswa"
                    required
                  />
                </div>
                <div className="form-col">
                  <label>NIS</label>
                  <input
                    type="text"
                    value={formData.nis}
                    onChange={(e) =>
                      setFormData({ ...formData, nis: e.target.value })
                    }
                    placeholder="Masukkan NIS"
                    required
                  />
                </div>
              </div>

              <div className="form-col">
                <label>Kelas</label>
                <select
                  value={formData.kelas}
                  onChange={(e) =>
                    setFormData({ ...formData, kelas: e.target.value })
                  }
                  required
                >
                  <option value="">Pilih Kelas</option>
                  <option value="XII A">XII.1</option>
                  <option value="XII.2">XII.2</option>
                  <option value="XII.3">XII.3</option>
                </select>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn-save">
                  <Save size={18} />
                  {editId ? "Update" : "Simpan"}
                </button>
                <button
                  type="button"
                  className="btn-cancel"
                  onClick={handleReset}
                >
                  <X size={18} />
                  Batal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="table-section">
        {loading ? (
          <div className="loading">Memuat data...</div>
        ) : filteredSiswa.length === 0 ? (
          <div className="empty-state">
            <p>
              {searchTerm
                ? "Tidak ada data yang cocok"
                : "Belum ada data siswa"}
            </p>
            <p className="text-sm">
              {searchTerm
                ? "Coba ubah pencarian Anda"
                : 'Klik tombol "Tambah Siswa" untuk menambahkan'}
            </p>
          </div>
        ) : (
          <>
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>No</th>
                    <th>Nama</th>
                    <th>NIS</th>
                    <th>Kelas</th>
                    <th>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedSiswa.map((item, idx) => (
                    <tr key={item.id}>
                      <td>{startIdx + idx + 1}</td>
                      <td>{item.nama}</td>
                      <td>{item.nis}</td>
                      <td>{item.kelas}</td>
                      <td className="action-cell">
                        <button
                          className="btn-icon edit"
                          onClick={() => handleEdit(item)}
                          title="Edit"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          className="btn-icon delete"
                          onClick={() => handleDelete(item.id!)}
                          title="Hapus"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="pagination-section">
              <div className="pagination-info">
                Menampilkan {startIdx + 1} hingga{" "}
                {Math.min(endIdx, filteredSiswa.length)} dari{" "}
                {filteredSiswa.length} data
              </div>

              <div className="pagination-controls">
                <select
                  value={pageSize}
                  onChange={(e) => {
                    setPageSize(Number(e.target.value));
                    setCurrentPage(1);
                  }}
                  className="page-size-select"
                >
                  <option value="10">10 per halaman</option>
                  <option value="20">20 per halaman</option>
                  <option value="50">50 per halaman</option>
                  <option value="100">100 per halaman</option>
                </select>

                <div className="pagination-buttons">
                  <button
                    onClick={() => setCurrentPage(1)}
                    disabled={currentPage === 1}
                    className="btn-pagination"
                  >
                    {"<<"}
                  </button>
                  <button
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    className="btn-pagination"
                  >
                    {"<"}
                  </button>

                  <div className="page-numbers">
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      let pageNum;
                      if (totalPages <= 5) {
                        pageNum = i + 1;
                      } else if (currentPage <= 3) {
                        pageNum = i + 1;
                      } else if (currentPage >= totalPages - 2) {
                        pageNum = totalPages - 4 + i;
                      } else {
                        pageNum = currentPage - 2 + i;
                      }
                      return (
                        <button
                          key={pageNum}
                          onClick={() => setCurrentPage(pageNum)}
                          className={`page-number ${
                            currentPage === pageNum ? "active" : ""
                          }`}
                        >
                          {pageNum}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    onClick={() =>
                      setCurrentPage(Math.min(totalPages, currentPage + 1))
                    }
                    disabled={currentPage === totalPages}
                    className="btn-pagination"
                  >
                    {">"}
                  </button>
                  <button
                    onClick={() => setCurrentPage(totalPages)}
                    disabled={currentPage === totalPages}
                    className="btn-pagination"
                  >
                    {">>"}
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
