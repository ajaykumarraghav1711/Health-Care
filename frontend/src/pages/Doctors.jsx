// pages/Doctors.jsx
import React from 'react';
import { Card, Table } from 'react-bootstrap';

function Doctors() {
  const doctors = [
    { id: 1, name: 'Dr. Robert Brown', specialty: 'Cardiologist' },
    { id: 2, name: 'Dr. Emma Wilson', specialty: 'Neurologist' },
    { id: 3, name: 'Dr. Michael Lee', specialty: 'Pediatrician' },
  ];

  return (
    <div className="mt-4">
      <h2 className="text-center mb-4">Doctors</h2>
      <Card className="p-3 shadow-sm">
        <Table striped bordered hover responsive>
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Specialty</th>
            </tr>
          </thead>
          <tbody>
            {doctors.map((doc) => (
              <tr key={doc.id}>
                <td>{doc.id}</td>
                <td>{doc.name}</td>
                <td>{doc.specialty}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>
    </div>
  );
}

export default Doctors;
