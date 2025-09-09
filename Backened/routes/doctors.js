const express = require('express');
const { check, validationResult } = require('express-validator');
const Doctor = require('../models/Doctor');
const auth = require('../middleware/auth');

const router = express.Router();

// Get all doctors
router.get('/', auth, async (req, res) => {
  try {
    const doctors = await Doctor.find().sort({ createdAt: -1 });
    res.json(doctors);
  } catch (error) {
    console.error(error.message);
    res.status(500).send('Server error');
  }
});

// Get specific doctor
router.get('/:id', auth, async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);

    if (!doctor) {
      return res.status(404).json({ message: 'Doctor not found' });
    }

    res.json(doctor);
  } catch (error) {
    console.error(error.message);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Doctor not found' });
    }
    res.status(500).send('Server error');
  }
});

// Create doctor
router.post('/', [
  auth,
  [
    check('name', 'Name is required').not().isEmpty(),
    check('specialization', 'Specialization is required').not().isEmpty(),
    check('contact', 'Contact information is required').not().isEmpty(),
    check('experience', 'Experience is required').isInt({ min: 0 }),
    check('hospital', 'Hospital is required').not().isEmpty()
  ]
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { name, specialization, contact, experience, hospital } = req.body;

  try {
    const newDoctor = new Doctor({
      user: req.user.id,
      name,
      specialization,
      contact,
      experience,
      hospital
    });

    const doctor = await newDoctor.save();
    res.json(doctor);
  } catch (error) {
    console.error(error.message);
    res.status(500).send('Server error');
  }
});

// Update doctor
router.put('/:id', auth, async (req, res) => {
  const { name, specialization, contact, experience, hospital } = req.body;

  // Build doctor object
  const doctorFields = {};
  if (name) doctorFields.name = name;
  if (specialization) doctorFields.specialization = specialization;
  if (contact) doctorFields.contact = contact;
  if (experience) doctorFields.experience = experience;
  if (hospital) doctorFields.hospital = hospital;

  try {
    let doctor = await Doctor.findById(req.params.id);

    if (!doctor) {
      return res.status(404).json({ message: 'Doctor not found' });
    }

    // Check user owns the doctor
    if (doctor.user.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    doctor = await Doctor.findByIdAndUpdate(
      req.params.id,
      { $set: doctorFields },
      { new: true }
    );

    res.json(doctor);
  } catch (error) {
    console.error(error.message);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Doctor not found' });
    }
    res.status(500).send('Server error');
  }
});

// Delete doctor
router.delete('/:id', auth, async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);

    if (!doctor) {
      return res.status(404).json({ message: 'Doctor not found' });
    }

    // Check user owns the doctor
    if (doctor.user.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    await Doctor.findByIdAndRemove(req.params.id);
    res.json({ message: 'Doctor removed' });
  } catch (error) {
    console.error(error.message);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Doctor not found' });
    }
    res.status(500).send('Server error');
  }
});

module.exports = router;