const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    birthDate: Date,
    position: { type: String, required: true },
    department: { type: String, required: true },
    hireDate: Date,

    safetyTrainingPassed: { type: Boolean, default: false },
    entryInstructionDate: Date,
    workplaceInstructionDate: Date,
    repeatInstructionDate: Date,
    knowledgeTestDate: Date,
    knowledgeTestResult: String,
    specialTrainingName: String,
    specialTrainingDate: Date,
    certificateNumber: String,

    violations: String,

    lastMedicalCheckDate: Date,
    medicalConclusion: String,
    sickLeaveStart: Date,
    sickLeaveEnd: Date,

    uniformGivenDate: Date,
    uniformStatus: {
      type: String,
      enum: ["", "new", "used", "replaced"],
      default: "",
    },
    otherPPE: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Employee", employeeSchema);
