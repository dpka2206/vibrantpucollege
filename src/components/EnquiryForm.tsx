import { WhatsAppForm } from "./WhatsAppForm";

export function EnquiryForm() {
  return (
    <WhatsAppForm
      title="Send an enquiry"
      intro="We’ll call you back, usually the same day."
      subject="Admission enquiry"
      doneTitle="Enquiry ready"
      footnote="Next, you’ll review and send it on WhatsApp."
      buttonClassName="btn-navy"
      fields={[
        { name: "name", label: "Your name", short: "Name", rule: "name", autoComplete: "name" },
        { name: "phone", label: "Mobile", short: "Mobile", type: "phone", rule: "phone", placeholder: "98765 43210" },
        {
          name: "topic",
          label: "I’m asking about",
          short: "About",
          type: "select",
          options: ["Admission to I PUC", "Scholarship exam", "Hostel", "Medical Excel (long term)", "Something else"],
          full: true,
        },
        {
          name: "message",
          label: "Message",
          short: "Message",
          type: "textarea",
          optional: true,
          placeholder: "Anything you’d like us to know",
          full: true,
        },
      ]}
    />
  );
}
