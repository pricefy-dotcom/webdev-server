import EnrollmentsDao from "./dao";

// Enroll / unenroll now live in Courses/routes.ts (6.4.3.4).
// This keeps the Chapter 5 "list all enrollments" route your client uses.
export default function EnrollmentRoutes(app) {
  const dao = EnrollmentsDao();

  const findAllEnrollments = async (req, res) => {
    const enrollments = await dao.findAllEnrollments();
    res.json(enrollments);
  };

  app.get("/api/enrollments", findAllEnrollments);
}
