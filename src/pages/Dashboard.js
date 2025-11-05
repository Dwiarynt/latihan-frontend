import React, { useEffect, useState } from 'react';
import { Table, Button, Container, Card } from 'react-bootstrap';
import api from '../api/api';
import FormModal from '../components/FormModal';
import AppNavbar from '../components/Navbar';

function Dashboard() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ title: '', description: '' });
  const [show, setShow] = useState(false);
  const [editId, setEditId] = useState(null);

  const fetchData = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await api.get('/items', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setItems(res.data);
    } catch (err) {
      console.error('Gagal mengambil data:', err);
    }
  };

  const handleSave = async () => {
    const token = localStorage.getItem('token');
    try {
      if (editId) {
        await api.put(`/items/${editId}`, form, {
          headers: { Authorization: `Bearer ${token}` },
        });
        alert('✅ Data berhasil diperbarui!');
      } else {
        await api.post('/items', form, {
          headers: { Authorization: `Bearer ${token}` },
        });
        alert('✅ Data berhasil ditambahkan!');
      }
      setForm({ title: '', description: '' });
      setEditId(null);
      setShow(false);
      fetchData();
    } catch (err) {
      alert('❌ Terjadi kesalahan saat menyimpan data.');
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    const token = localStorage.getItem('token');
    if (window.confirm('Yakin ingin menghapus data ini?')) {
      try {
        await api.delete(`/items/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        fetchData();
        alert('🗑️ Data berhasil dihapus!');
      } catch (err) {
        alert('❌ Gagal menghapus data.');
        console.error(err);
      }
    }
  };

  const handleEdit = (item) => {
    setForm({ title: item.title, description: item.description });
    setEditId(item.id);
    setShow(true);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <AppNavbar />
      <Container className="py-4">
        <Card className="shadow-lg border-0 rounded-4">
          <Card.Header className="d-flex justify-content-between align-items-center bg-primary text-white rounded-top-4">
            <h4 className="mb-0 fw-semibold">📊 Dashboard Data</h4>
            <Button
              variant="light"
              onClick={() => setShow(true)}
              className="fw-semibold"
            >
              + Tambah Data
            </Button>
          </Card.Header>

          <Card.Body>
            <Table hover responsive className="align-middle text-center">
              <thead className="table-light">
                <tr>
                  <th>#</th>
                  <th>Judul</th>
                  <th>Deskripsi</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {items.length > 0 ? (
                  items.map((item, i) => (
                    <tr
                      key={item.id}
                      style={{ transition: 'background 0.2s' }}
                      className="table-row-hover"
                    >
                      <td>{i + 1}</td>
                      <td className="fw-semibold">{item.title}</td>
                      <td>{item.description}</td>
                      <td>
                        <Button
                          size="sm"
                          variant="warning"
                          className="me-2 fw-semibold"
                          onClick={() => handleEdit(item)}
                        >
                          ✏️ Edit
                        </Button>
                        <Button
                          size="sm"
                          variant="danger"
                          className="fw-semibold"
                          onClick={() => handleDelete(item.id)}
                        >
                          🗑️ Hapus
                        </Button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="text-muted py-4">
                      Belum ada data untuk ditampilkan.
                    </td>
                  </tr>
                )}
              </tbody>
            </Table>
          </Card.Body>
        </Card>

        <FormModal
          show={show}
          handleClose={() => setShow(false)}
          form={form}
          setForm={setForm}
          handleSave={handleSave}
          editId={editId}
        />
      </Container>
    </>
  );
}

export default Dashboard;
