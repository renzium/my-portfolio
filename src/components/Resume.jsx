import CVDocument from "./CVDocument.jsx";
import resume from "../resume/resume.json";

/** Public, general-purpose resume. Tailored CVs stay local (see /cvs in dev). */
export default function Resume() {
  return <CVDocument cv={resume} />;
}
