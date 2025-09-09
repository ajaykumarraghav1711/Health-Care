// pages/Mappings.jsx
import React from 'react';
import { Card, Table } from 'react-bootstrap';

function Mappings() {
  const mappings = [
    { id: 1, patient: 'John Doe', doctor: 'Dr. Robert Brown' },
    { id: 2, patient: 'Jane Smith', doctor: 'Dr. Emma Wilson' },
    { id: 3, patient: 'Alice Johnson', doctor: 'Dr. Michael Lee' },
  ];

  return (
    <div className="mt-4">
      <h2 className="text-center mb-4">Patient-Doctor Mappings</h2>
      <Card className="p-3 shadow-sm">
        <Table striped bordered hover responsive>
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Patient</th>
              <th>Doctor</th>
            </tr>
          </thead>
          <tbody>
            {mappings.map((map) => (
              <tr key={map.id}>
                <td>{map.id}</td>
                <td>{map.patient}</td>
                <td>{map.doctor}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>
    </div>
  );
}

export default Mappings;
