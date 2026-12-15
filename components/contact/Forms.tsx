import ContactForm from "./ContactForm";
import Address from "./Address";

const Forms = () => {
  return (
    <section className="mt-14 grid items-start gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <ContactForm />
      <Address />
    </section>
  );
};

export default Forms;
