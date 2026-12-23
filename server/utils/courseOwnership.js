// Ownership checks for instructor-only course editing.
// The isInstructor middleware only proves the caller HAS the Instructor role.
// It does not prove they own the course being changed, so without these checks
// any instructor could edit or delete any other instructor's course.
// Each helper returns the owned document, or null if it doesn't exist or isn't
// owned by userId. Callers should respond 404 in both cases so that we don't
// reveal whether another instructor's course exists.
const mongoose = require("mongoose")
const Course = require("../models/Course")
const Section = require("../models/Section")

const isValidId = (id) =>
  typeof id === "string" && mongoose.Types.ObjectId.isValid(id)

// Course owned by userId.
exports.findOwnedCourse = async (courseId, userId) => {
  if (!isValidId(courseId)) return null
  return Course.findOne({ _id: courseId, instructor: userId })
}

// Course owned by userId that contains the given section.
exports.findCourseOwningSection = async (sectionId, userId) => {
  if (!isValidId(sectionId)) return null
  return Course.findOne({ courseContent: sectionId, instructor: userId })
}

// Section (inside a course owned by userId) that contains the given subsection.
exports.findSectionOwningSubSection = async (subSectionId, sectionId, userId) => {
  if (!isValidId(subSectionId) || !isValidId(sectionId)) return null
  const course = await exports.findCourseOwningSection(sectionId, userId)
  if (!course) return null
  return Section.findOne({ _id: sectionId, subSection: subSectionId })
}
