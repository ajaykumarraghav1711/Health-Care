// pages/Patients.jsx
import React from 'react';
import { Card, Table } from 'react-bootstrap';

function Patient() {
  const patients = [
    { id: 1, name: 'John Doe', age: 30, disease: 'Flu' },
    { id: 2, name: 'Jane Smith', age: 25, disease: 'Cold' },
    { id: 3, name: 'Alice Johnson', age: 35, disease: 'Diabetes' },
  ];

  return (
    <div className="mt-4">
      <h2 className="text-center mb-4">Patients</h2>
      <Card className="p-3 shadow-sm">
        <Table striped bordered hover responsive>
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Age</th>
              <th>Disease</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((patient) => (
              <tr key={patient.id}>
                <td>{patient.id}</td>
                <td>{patient.name}</td>
                <td>{patient.age}</td>
                <td>{patient.disease}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>
    </div>
  );
}

export default Patient;
