export type Page = { title: string; intro: string; blocks: { heading: string; text: string }[]; show?: "programs" | "faculty" | "contact" };
export const pages: Record<string, Page> = {
  about: { title: "About the college", intro: "A nursing college serving Surajpur and the surrounding region.", blocks: [
    { heading: "Our aim", text: "To prepare nurses who are competent, attentive and respectful of every patient." },
    { heading: "Recognition and affiliation", text: "Details will be published once verified." } ] },
  programmes: { title: "Programmes", intro: "Proposed courses, awaiting official confirmation.", show: "programs", blocks: [] },
  admissions: { title: "Admissions", intro: "How applying will work. Dates are to be announced.", blocks: [
    { heading: "1. Enquire", text: "Ask the college which programmes are open and what you need to be eligible." },
    { heading: "2. Apply", text: "Submit the application with your academic and identity documents." },
    { heading: "3. Verify and enrol", text: "Follow the counselling and document checks that apply to your programme." } ] },
  faculty: { title: "Faculty", intro: "The people who teach and supervise.", show: "faculty", blocks: [] },
  campus: { title: "Campus and clinical learning", intro: "Facility details and photographs are awaiting verification.", blocks: [
    { heading: "Skills laboratory", text: "Information pending." }, { heading: "Library", text: "Information pending." },
    { heading: "Clinical training", text: "Hospital training arrangements will be listed once confirmed." } ] },
  contact: { title: "Contact", intro: "Official contact details for enquiries.", show: "contact", blocks: [] },
};
