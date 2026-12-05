import model from "./model";
import "../Courses/model";
import "../Users/model";

export default function EnrollmentsDao() {
  const findAllEnrollments = () => model.find();
  // populate("course") swaps each course id for the full course document
  const findCoursesForUser = async (userId) => {
    const enrollments = await model.find({ user: userId }).populate("course");
    return enrollments.map((enrollment) => enrollment.course).filter(Boolean);
  };
  const findUsersForCourse = async (courseId) => {
    const enrollments = await model.find({ course: courseId }).populate("user");
    return enrollments.map((enrollment) => enrollment.user).filter(Boolean);
  };
  const enrollUserInCourse = (userId, courseId) =>
    model.create({
      user: userId,
      course: courseId,
      _id: `${userId}-${courseId}`,
    });
  const unenrollUserFromCourse = (user, course) =>
    model.deleteOne({ user, course });
  const unenrollAllUsersFromCourse = (courseId) =>
    model.deleteMany({ course: courseId });
  return {
    findAllEnrollments,
    findCoursesForUser,
    findUsersForCourse,
    enrollUserInCourse,
    unenrollUserFromCourse,
    unenrollAllUsersFromCourse,
  };
}
