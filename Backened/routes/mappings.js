const express = require('express');
const { check, validationResult } = require('express-validator');
const Mapping = require('../models/Mapping');
const Patient = require('../models/Patient');
const Doctor = require('../models/Doctor');
const auth = require('../middleware/auth');

const router = express.Router();

// Get all mappings
router.get('/', auth, async (req, res) => {
  try {
    const mappings = await Mapping.find()
      .populate('patient', ['name', 'age', 'gender'])
      .populate('doctor', ['name', 'specialization', 'hospital'])
      .sort({ assignedDate: -1 });
    
    res.json(mappings);
  } catch (error) {
    console.error(error.message);
    res.status(500).send('Server error');
  }
});

// Get mappings for a specific patient
router.get('/:patientId', auth, async (req, res) => {
  try {
    const mappings = await Mapping.find({ patient: req.params.patientId })
      .populate('doctor', ['name', 'specialization', 'hospital']);
    
    res.json(mappings);
  } catch (error) {
    console.error(error.message);
    res.status(500).send('Server error');
  }
});

// Create mapping
router.post('/', [
  auth,
  [
    check('patient', 'Patient is required').not().isEmpty(),
    check('doctor', 'Doctor is required').not().isEmpty()
  ]
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { patient, doctor, notes } = req.body;

  try {
    // Check if patient exists and belongs to user
    const patientRecord = await Patient.findOne({ 
      _id: patient, 
      user: req.user.id 
    });
    
    if (!patientRecord) {
      return res.status(404).json({ message: 'Patient not found' });
    }

    // Check if doctor exists
    const doctorRecord = await Doctor.findById(doctor);
    if (!doctorRecord) {
      return res.status(404).json({ message: 'Doctor not found' });
    }

    // Check if mapping already exists
    const existingMapping = await Mapping.findOne({ patient, doctor });
    if (existingMapping) {
      return res.status(400).json({ message: 'Doctor already assigned to this patient' });
    }

    const newMapping = new Mapping({
      patient,
      doctor,
      notes
    });

    const mapping = await newMapping.save();
    
    // Populate the response with patient and doctor details
    await mapping.populate('patient', ['name', 'age', 'gender']);
    await mapping.populate('doctor', ['name', 'specialization', 'hospital']);
    
    res.json(mapping);
  } catch (error) {
    console.error(error.message);
    res.status(500).send('Server error');
  }
});

// Delete mapping
router.delete('/:id', auth, async (req, res) => {
  try {
    const mapping = await Mapping.findById(req.params.id)
      .populate('patient', 'user');
    
    if (!mapping) {
      return res.status(404).json({ message: 'Mapping not found' });
    }

    // Check user owns the patient in the mapping
    if (mapping.patient.user.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    await Mapping.findByIdAndRemove(req.params.id);
    res.json({ message: 'Mapping removed' });
  } catch (error) {
    console.error(error.message);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Mapping not found' });
    }
    res.status(500).send('Server error');
  }
});

module.exports = router;