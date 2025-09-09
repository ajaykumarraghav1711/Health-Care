const express = require('express');
const { check, validationResult } = require('express-validator');
const Patient = require('../models/Patient');
const auth = require('../middleware/auth');

const router = express.Router();

// Get all patients for the authenticated user
router.get('/', auth, async (req, res) => {
  try {
    const patients = await Patient.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(patients);
  } catch (error) {
    console.error(error.message);
    res.status(500).send('Server error');
  }
});

// Get specific patient
router.get('/:id', auth, async (req, res) => {
  try {
    const patient = await Patient.findOne({ 
      _id: req.params.id, 
      user: req.user.id 
    });

    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }

    res.json(patient);
  } catch (error) {
    console.error(error.message);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Patient not found' });
    }
    res.status(500).send('Server error');
  }
});

// Create patient
router.post('/', [
  auth,
  [
    check('name', 'Name is required').not().isEmpty(),
    check('age', 'Age is required').isInt({ min: 0 }),
    check('gender', 'Gender is required').not().isEmpty(),
    check('contact', 'Contact information is required').not().isEmpty()
  ]
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { name, age, gender, contact, address, medicalHistory } = req.body;

  try {
    const newPatient = new Patient({
      user: req.user.id,
      name,
      age,
      gender,
      contact,
      address,
      medicalHistory
    });

    const patient = await newPatient.save();
    res.json(patient);
  } catch (error) {
    console.error(error.message);
    res.status(500).send('Server error');
  }
});

// Update patient
router.put('/:id', auth, async (req, res) => {
  const { name, age, gender, contact, address, medicalHistory } = req.body;

  // Build patient object
  const patientFields = {};
  if (name) patientFields.name = name;
  if (age) patientFields.age = age;
  if (gender) patientFields.gender = gender;
  if (contact) patientFields.contact = contact;
  if (address) patientFields.address = address;
  if (medicalHistory) patientFields.medicalHistory = medicalHistory;

  try {
    let patient = await Patient.findById(req.params.id);

    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }

    // Check user owns the patient
    if (patient.user.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    patient = await Patient.findByIdAndUpdate(
      req.params.id,
      { $set: patientFields },
      { new: true }
    );

    res.json(patient);
  } catch (error) {
    console.error(error.message);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Patient not found' });
    }
    res.status(500).send('Server error');
  }
});

// Delete patient
router.delete('/:id', auth, async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);

    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }

    // Check user owns the patient
    if (patient.user.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    await Patient.findByIdAndRemove(req.params.id);
    res.json({ message: 'Patient removed' });
  } catch (error) {
    console.error(error.message);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Patient not found' });
    }
    res.status(500).send('Server error');
  }
});

module.exports = router;