import AttemptsDao from "./dao";
import QuizzesDao from "../Quizzes/dao";

export default function AttemptRoutes(app) {
  const dao = AttemptsDao();
  const quizzesDao = QuizzesDao();

  const findMyAttempts = async (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const attempts = await dao.findAttemptsForUser(currentUser._id);
    res.json(attempts);
  };
  const findMyAttemptsForQuiz = async (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const attempts = await dao.findAttemptsForQuiz(req.params.quizId, currentUser._id);
    res.json(attempts);
  };
  const submitAttempt = async (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const { quizId } = req.params;
    const quiz = await quizzesDao.findQuizById(quizId);
    const attempts = await dao.findAttemptsForQuiz(quizId, currentUser._id);
    const allowed = quiz.multipleAttempts ? quiz.howManyAttempts : 1;
    if (attempts.length >= allowed) {
      res.status(403).json({ message: "No attempts left" });
      return;
    }
    const attempt = await dao.createAttempt({
      ...req.body,
      quiz: quizId,
      user: currentUser._id,
      attempt: attempts.length + 1,
    });
    res.json(attempt);
  };

  app.get("/api/users/current/attempts", findMyAttempts);
  app.get("/api/quizzes/:quizId/attempts", findMyAttemptsForQuiz);
  app.post("/api/quizzes/:quizId/attempts", submitAttempt);
}
