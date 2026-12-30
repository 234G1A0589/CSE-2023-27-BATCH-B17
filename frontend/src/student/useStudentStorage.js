import { useOutletContext } from "react-router-dom";

// Keep local practice, drafts and preferences separate on shared computers.
// Older unowned demo keys are left untouched and never assigned to a real login.
export default function useStudentStorage(suffix = "") {
  const user = useOutletContext();
  return "codepulse:student:" + user.id + ":" + suffix;
}
