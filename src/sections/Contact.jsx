import { useRef, useState } from "react";
import TitleHeader from "../components/TitleHeader";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const formRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = async (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); // Show loading

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY
      );

      // Reset form and stop loading
    setForm({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("EmailJS Error:", error);
    } finally {
      setLoading(false); 
    }
  };

  return (
    <section id="contact" className="flex justify-center items-center  text-white px-5">
      <div className="w-full max-w-6xl card-border rounded-xl p-10">
        <TitleHeader title="Kontakta mig!" />
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="w-full flex flex-col gap-7 mt-8"
        >
          <div>
            <label htmlFor="name" className="block text-lg font-medium text-gray-300">
              Ditt namn
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Vad är ditt namn?"
              className="w-full mt-2 p-4 bg-gray-700 text-white text-lg rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-lg font-medium text-gray-300">
              Din email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Vad är din email?"
              className="w-full mt-2 p-4 bg-gray-700 text-white text-lg rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-lg font-medium text-gray-300">
              Ditt meddelande
            </label>
            <textarea
              id="message"
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Skriv ditt meddelande här..."
              rows="5"
              className="w-full mt-2 p-4 bg-gray-700 text-white text-lg rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div className="text-center flex justify-center">
            <button type="submit" className="cta-button group w-full max-w-md" disabled={loading}>
              <div className="bg-circle"></div>
              <p className="text">{loading ? "Skickar..." : "Skicka meddelande"}</p>
              <div className="arrow-wrapper">
                <img src="/images/arrow-down.svg" alt="arrow" />
              </div>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Contact;