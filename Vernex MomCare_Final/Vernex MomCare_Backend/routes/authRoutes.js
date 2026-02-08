const express = require("express");
const router = express.Router();
const User = require('../models/User');
const Patient = require('../models/Patient');

const {
  login,
  createDoctorByAdmin,
  createPatientByDoctor,
} = require("../controllers/authController");

// ================= AUTH =================
router.post("/login", login);

// ================= ADMIN =================
router.post("/admin/create-doctor", createDoctorByAdmin);

// ✅ GET ALL DOCTORS WITH PATIENT COUNT (ADMIN)
router.get('/admin/doctors', async (req, res) => {
  try {
    const doctors = await User.find({ role: 'doctor' }).select('-password');

    // 🔥 Attach patient count to each doctor
    const doctorsWithCounts = await Promise.all(
      doctors.map(async (doctor) => {
        const patientCount = await Patient.countDocuments({
          doctorId: doctor._id,
        });

        return {
          _id: doctor._id,
          name: doctor.name,
          email: doctor.email,
          specialty: doctor.specialty,
          phone: doctor.phone,
          patientCount,
        };
      })
    );

    res.status(200).json({
      success: true,
      doctors: doctorsWithCounts,
    });
  } catch (error) {
    console.error('Error fetching doctors:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch doctors',
    });
  }
});

// ================= DOCTOR =================
router.post("/doctor/create-patient", createPatientByDoctor);

// Get all patients for a doctor
router.get('/doctor/patients/:doctorId', async (req, res) => {
  try {
    const { doctorId } = req.params;

    const patients = await Patient.find({ doctorId });

    res.status(200).json({
      success: true,
      patients,
    });
  } catch (error) {
    console.error('Fetch patients error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch patients',
    });
  }
});

module.exports = router;
