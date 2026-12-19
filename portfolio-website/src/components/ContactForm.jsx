
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

function ContactForm() {
  const formRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    setLoading(true);
    setStatus("");

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      );

      setStatus("Your message has been sent successfully!");
      formRef.current.reset();
    } catch (error) {
      console.error("EmailJS status:", error.status);
      console.error("EmailJS response:", error.text);

      setStatus(`Message failed: ${error.text || "Unknown error"}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="contact-form">
      <div className="form-group">
        <label>Your Name</label>
        <input
          type="text"
          name="from_name"
          placeholder="Enter your name"
          required
          maxLength="100"
        />
      </div>

      <div className="form-group">
        <label>Your Email</label>
        <input
          type="email"
          name="reply_to"
          placeholder="Enter your email"
          required
          maxLength="150"
        />
      </div>

      <div className="form-group">
        <label>Subject</label>
        <input
          type="text"
          name="subject"
          placeholder="What would you like to discuss?"
          required
          maxLength="150"
        />
      </div>

      <div className="form-group">
        <label>Your Message</label>
        <textarea
          name="message"
          rows="6"
          placeholder="Write your message..."
          required
          maxLength="5000"
        />
      </div>

      <button
        type="submit"
        className="primary-button"
        disabled={loading}
      >
        {loading ? "Sending..." : "Send Message →"}
      </button>

      {status && (
        <p className="form-status" role="status">
          {status}
        </p>
      )}
    </form>
  );
}

export default ContactForm;