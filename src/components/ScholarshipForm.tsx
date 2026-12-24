import { CENTRES } from "@/data/scholarship";
import { WhatsAppForm } from "./WhatsAppForm";

export function ScholarshipForm() {
  return (
    <WhatsAppForm
      title="Student details"
      intro="Fields marked optional can be left blank."
      subject="Scholarship exam registration"
      doneTitle="Registration ready"
      footnote="Next, you’ll review your details and send them on WhatsApp."
      buttonClassName="btn-sun"
      fields={[
        {
          name: "name",
          label: "Student’s full name",
          short: "Student",
          rule: "name",
          autoComplete: "name",
          placeholder: "As on the Class 10 marks card",
          full: true,
        },
        { name: "phone", label: "Parent’s mobile", short: "Mobile", type: "phone", rule: "phone", placeholder: "98765 43210" },
        {
          name: "board",
          label: "Class 10 board",
          short: "Board",
          type: "select",
          rule: "select",
          emptyOption: "Select",
          options: ["Karnataka SSLC", "CBSE", "ICSE", "Other"],
        },
        {
          name: "programme",
          label: "Programme",
          short: "Programme",
          type: "select",
          rule: "select",
          emptyOption: "Select",
          options: ["Vistaara · PCMB · NEET + K-CET", "Akanksha · PCMC · JEE + K-CET", "Not sure yet"],
        },
        {
          name: "centre",
          label: "Exam centre",
          short: "Centre",
          type: "select",
          optional: true,
          emptyOption: "Choose a centre",
          options: CENTRES.map((c) => c.label),
        },
        { name: "school", label: "School", short: "School", optional: true, placeholder: "School name", full: true },
      ]}
    />
  );
}
