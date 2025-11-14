import React, { useState, useEffect, useMemo } from "react";
import { supabase } from "../supabaseConfig";
import type { Siswa, Nilai } from "../supabaseConfig";
import { Plus, Edit2, Trash2, Save, X, Download, Search } from "lucide-react";
import "./InputNilai.css";

export default function InputNilai() {
  const [nilai, setNilai] = useState<Nilai[]>([]);
  const [siswaList, setSiswaList] = useState<Siswa[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [searchTermNilai, setSearchTermNilai] = useState("");
  const [searchTermSiswa, setSearchTermSiswa] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [exporting, setExporting] = useState(false);
  const [formData, setFormData] = useState<Nilai>({
    nama: "",
    nis: "",
    kelas: "",
    jenis_penilaian: "",
    nilai: 0,
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [nilaiRes, siswaRes] = await Promise.all([
        supabase
          .from("nilai")
          .select("*")
          .order("created_at", { ascending: false }),
        supabase.from("siswa").select("*"),
      ]);

      if (nilaiRes.error) throw nilaiRes.error;
      if (siswaRes.error) throw siswaRes.error;

      setNilai(nilaiRes.data || []);
      setSiswaList(siswaRes.data || []);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSiswaSelect = (siswa: Siswa) => {
    setFormData({
      ...formData,
      nama: siswa.nama,
      nis: siswa.nis,
      kelas: siswa.kelas,
    });
    setSearchTermSiswa(siswa.nama);
    setShowSuggestions(false);
  };

  // Filter siswa for autocomplete
  const filteredSiswa = siswaList.filter(
    (s) =>
      s.nama.toLowerCase().includes(searchTermSiswa.toLowerCase()) ||
      s.nis.toLowerCase().includes(searchTermSiswa.toLowerCase())
  );

  // Filter nilai for table
  const filteredNilai = useMemo(() => {
    return nilai.filter(
      (n) =>
        n.nama.toLowerCase().includes(searchTermNilai.toLowerCase()) ||
        n.nis.toLowerCase().includes(searchTermNilai.toLowerCase()) ||
        n.kelas.toLowerCase().includes(searchTermNilai.toLowerCase()) ||
        n.jenis_penilaian.toLowerCase().includes(searchTermNilai.toLowerCase())
    );
  }, [nilai, searchTermNilai]);

  // Pagination
  const totalPages = Math.ceil(filteredNilai.length / pageSize);
  const startIdx = (currentPage - 1) * pageSize;
  const endIdx = startIdx + pageSize;
  const paginatedNilai = filteredNilai.slice(startIdx, endIdx);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      if (
        !formData.nama ||
        !formData.nis ||
        !formData.jenis_penilaian ||
        !formData.nilai
      ) {
        setError("Semua field harus diisi");
        return;
      }

      if (formData.nilai < 0 || formData.nilai > 100) {
        setError("Nilai harus antara 0-100");
        return;
      }

      if (editId) {
        const { error } = await supabase
          .from("nilai")
          .update(formData)
          .eq("id", editId);

        if (error) throw error;
      } else {
        const { error } = await supabase.from("nilai").insert([formData]);

        if (error) throw error;
      }

      setFormData({
        nama: "",
        nis: "",
        kelas: "",
        jenis_penilaian: "",
        nilai: 0,
      });
      setSearchTermSiswa("");
      setEditId(null);
      setShowModal(false);
      setCurrentPage(1);
      fetchData();
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      }
    }
  };

  const handleEdit = (item: Nilai) => {
    setFormData(item);
    setSearchTermSiswa(item.nama);
    setEditId(item.id || null);
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Apakah Anda yakin ingin menghapus?")) return;

    try {
      const { error } = await supabase.from("nilai").delete().eq("id", id);

      if (error) throw error;
      fetchData();
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      }
    }
  };

  const handleReset = () => {
    setFormData({
      nama: "",
      nis: "",
      kelas: "",
      jenis_penilaian: "",
      nilai: 0,
    });
    setSearchTermSiswa("");
    setEditId(null);
    setShowModal(false);
  };

  const getGrade = (value: number) => {
    if (value >= 85) return "A";
    if (value >= 70) return "B";
    if (value >= 60) return "C";
    if (value >= 50) return "D";
    return "E";
  };

  const getGradeColor = (grade: string) => {
    const colors: { [key: string]: string } = {
      A: "#4caf50",
      B: "#2196f3",
      C: "#ff9800",
      D: "#f44336",
      E: "#9c27b0",
    };
    return colors[grade] || "#999";
  };

  // Export to Excel
  const handleExportExcel = async () => {
    try {
      setExporting(true);

      const headers = [
        "No",
        "Nama",
        "NIS",
        "Kelas",
        "Penilaian",
        "Nilai",
        "Grade",
        "Dibuat",
      ];
      const rows = filteredNilai.map((item, idx) => [
        idx + 1,
        item.nama,
        item.nis,
        item.kelas,
        item.jenis_penilaian,
        item.nilai,
        getGrade(item.nilai),
        new Date(item.created_at || "").toLocaleDateString("id-ID"),
      ]);

      let csv = headers.join(",") + "\n";
      rows.forEach((row) => {
        csv += row.map((cell) => `"${cell}"`).join(",") + "\n";
      });

      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const link = document.createElement("a");
      const url = URL.createObjectURL(blob);
      link.setAttribute("href", url);
      link.setAttribute("download", `data_nilai_${new Date().getTime()}.csv`);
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
    <div className="input-nilai">
      <div className="nilai-header">
        <h2>📝 Input Nilai</h2>
        <div className="header-actions">
          <button className="btn-primary" onClick={() => setShowModal(true)}>
            <Plus size={20} />
            Tambah Nilai
          </button>
          <button
            className="btn-export"
            onClick={handleExportExcel}
            disabled={exporting || filteredNilai.length === 0}
          >
            <Download size={20} />
            {exporting ? "Mengekspor..." : "Export Excel"}
          </button>
        </div>
      </div>

      {error && <div className="alert-error">{error}</div>}

      {/* Search Box for Nilai Table */}
      <div className="search-box">
        <Search size={20} className="search-icon" />
        <input
          type="text"
          placeholder="Cari nama, NIS, kelas, atau jenis penilaian..."
          value={searchTermNilai}
          onChange={(e) => {
            setSearchTermNilai(e.target.value);
            setCurrentPage(1);
          }}
          className="search-input"
        />
        {searchTermNilai && (
          <button
            className="clear-search"
            onClick={() => {
              setSearchTermNilai("");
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
              <h3>{editId ? "Edit Nilai" : "Input Nilai Baru"}</h3>
              <button className="modal-close" onClick={handleReset}>
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="modal-body">
              <div className="form-col full">
                <label>Cari Siswa (Nama atau NIS)</label>
                <div className="search-wrapper">
                  <Search size={18} className="search-icon" />
                  <input
                    type="text"
                    value={searchTermSiswa}
                    onChange={(e) => {
                      setSearchTermSiswa(e.target.value);
                      setShowSuggestions(true);
                    }}
                    onFocus={() => setShowSuggestions(true)}
                    placeholder="Ketik nama atau NIS siswa..."
                    required
                  />
                  {showSuggestions && searchTermSiswa && (
                    <div className="suggestions">
                      {filteredSiswa.length === 0 ? (
                        <div className="suggestion-item empty">
                          Siswa tidak ditemukan
                        </div>
                      ) : (
                        filteredSiswa.map((siswa) => (
                          <div
                            key={siswa.id}
                            className="suggestion-item"
                            onClick={() => handleSiswaSelect(siswa)}
                          >
                            <div className="suggestion-name">{siswa.nama}</div>
                            <div className="suggestion-meta">
                              {siswa.nis} • {siswa.kelas}
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  )}
                </div>
              </div>

              <div className="form-row">
                <div className="form-col">
                  <label>NIS</label>
                  <input
                    type="text"
                    value={formData.nis}
                    readOnly
                    className="readonly"
                    placeholder="-"
                  />
                </div>
                <div className="form-col">
                  <label>Kelas</label>
                  <input
                    type="text"
                    value={formData.kelas}
                    readOnly
                    className="readonly"
                    placeholder="-"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-col">
                  <label>Jenis Penilaian</label>
                  <select
                    value={formData.jenis_penilaian}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        jenis_penilaian: e.target.value,
                      })
                    }
                    required
                  >
                    <option value="">Pilih Jenis</option>
                    <option value="UTS">UTS</option>
                    <option value="UAS">UAS</option>
                    <option value="Tugas">Tugas</option>
                    <option value="Quiz">Quiz</option>
                    <option value="Praktik">Praktik</option>
                  </select>
                </div>
                <div className="form-col">
                  <label>Nilai (0-100)</label>
                  <input
                    type="number"
                    value={formData.nilai || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        nilai: parseFloat(e.target.value),
                      })
                    }
                    min="0"
                    max="100"
                    placeholder="Masukkan nilai"
                    required
                  />
                </div>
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
        ) : filteredNilai.length === 0 ? (
          <div className="empty-state">
            <p>
              {searchTermNilai
                ? "Tidak ada data yang cocok"
                : "Belum ada data nilai"}
            </p>
            <p className="text-sm">
              {searchTermNilai
                ? "Coba ubah pencarian Anda"
                : 'Klik tombol "Tambah Nilai" untuk menambahkan'}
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
                    <th>Penilaian</th>
                    <th>Nilai</th>
                    <th>Grade</th>
                    <th>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedNilai.map((item, idx) => {
                    const grade = getGrade(item.nilai);
                    return (
                      <tr key={item.id}>
                        <td>{startIdx + idx + 1}</td>
                        <td>{item.nama}</td>
                        <td>{item.nis}</td>
                        <td>{item.kelas}</td>
                        <td>{item.jenis_penilaian}</td>
                        <td className="nilai-cell">{item.nilai}</td>
                        <td>
                          <span
                            className="grade-badge"
                            style={{ backgroundColor: getGradeColor(grade) }}
                          >
                            {grade}
                          </span>
                        </td>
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
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="pagination-section">
              <div className="pagination-info">
                Menampilkan {startIdx + 1} hingga{" "}
                {Math.min(endIdx, filteredNilai.length)} dari{" "}
                {filteredNilai.length} data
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
