import React from 'react';
import { Modal, Form, Button } from 'react-bootstrap';

function FormModal({ show, handleClose, form, setForm, handleSave, editId }) {
  return (
    <Modal
      show={show}
      onHide={handleClose}
      centered
      backdrop="static"
      keyboard={false}
    >
      <Modal.Header closeButton className="bg-primary text-white rounded-top-3">
        <Modal.Title className="fw-semibold">
          {editId ? '✏️ Edit Data' : '➕ Tambah Data'}
        </Modal.Title>
      </Modal.Header>

      <Modal.Body className="bg-light">
        <Form>
          <Form.Group className="mb-3">
            <Form.Label className="fw-semibold">Judul</Form.Label>
            <Form.Control
              type="text"
              placeholder="Masukkan judul"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="shadow-sm"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label className="fw-semibold">Deskripsi</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              placeholder="Masukkan deskripsi"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="shadow-sm"
            />
          </Form.Group>
        </Form>
      </Modal.Body>

      <Modal.Footer className="bg-light rounded-bottom-3">
        <Button variant="secondary" onClick={handleClose}>
          Batal
        </Button>
        <Button
          variant="primary"
          onClick={handleSave}
          className="fw-semibold"
        >
          Simpan
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default FormModal;
