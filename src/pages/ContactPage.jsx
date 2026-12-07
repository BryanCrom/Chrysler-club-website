// Author: Bryan Crombach
// Purpose: Display all the contact page information
import { Turnstile } from "@marsidev/react-turnstile";
import { Border, Modal } from "../components";
import useContact from "../hooks/useContact";

const ContactPage = () => {
  const { email, token, setToken, size, sendEmail, formRef, turnstileRef } =
    useContact();

  return (
    <main className="mx-auto mb-5 mt-32 max-w-2xl px-5 sm:mt-40 md:mt-44">
      <Border>
        <h1 className="mb-4 text-center font-serif text-4xl font-bold underline">
          Contact Us
        </h1>
        <form className="flex flex-col" ref={formRef} onSubmit={sendEmail}>
          <div className="mx-5 my-2.5 flex flex-col">
            <label
              className="flex flex-col font-serif text-lg font-semibold"
              id="full_name_label"
            >
              Full Name
              <input
                id="full_name_input"
                name="full_name"
                className="border-4 border-red-900 p-2"
                type="text"
                placeholder="Enter your name"
                required
                autoComplete="on"
              />
            </label>
          </div>
          <div className="mx-5 my-2.5 flex flex-col">
            <label
              className="flex flex-col font-serif text-lg font-semibold"
              id="email_label"
            >
              Email Address
              <input
                id="email_input"
                name="email"
                className="border-4 border-red-900 p-2"
                type="email"
                placeholder="Enter your email"
                required
                autoComplete="email"
              />
            </label>
          </div>
          <div className="hidden">
            <label>
              <input
                id="subject_input"
                name="subject"
                type="text"
                autoComplete="off"
              />
            </label>
          </div>
          <div className="mx-5 my-2.5 flex flex-col">
            <label
              className="flex flex-col font-serif text-lg font-semibold"
              id="message_label"
            >
              Message
              <textarea
                className="h-32 border-4 border-red-900 p-2"
                name="message"
                id="message_textarea"
                placeholder="Enter your message"
                required
              />
            </label>
          </div>
          <Turnstile
            className="mx-auto mt-2.5 flex"
            ref={turnstileRef}
            siteKey={import.meta.env.VITE_CLOUDFLARE_SITE_KEY}
            onSuccess={(token) => setToken(token)}
            onError={() => setToken(null)}
            onExpire={() => setToken(null)}
            options={{ size }}
          />
          <div className="m-5 flex items-center justify-center">
            <button
              type="submit"
              className="btn btn-wide h-14 rounded-3xl bg-red-900 font-serif text-white shadow-lg transition duration-200 ease-in-out hover:translate-y-0.5 hover:bg-red-800 hover:shadow-md"
              disabled={!token}
            >
              Send Message
            </button>
          </div>
        </form>
      </Border>

      <dialog id="success_modal" className="modal">
        <Modal
          title="Success"
          message={
            "Please double check this email address is correct so we can send you a reply:"
          }
          email={email}
          closeId="success_modal"
        />
      </dialog>
      <dialog id="error_modal" className="modal">
        <Modal
          title="error"
          message="Something went wrong."
          closeId="error_modal"
        />
      </dialog>
    </main>
  );
};

export default ContactPage;
