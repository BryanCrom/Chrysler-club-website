import emailjs from "@emailjs/browser";

import { useEffect, useRef, useState } from "react";

const useContact = () => {
  const formRef = useRef();
  const turnstileRef = useRef();

  const [email, setEmail] = useState("");
  const [token, setToken] = useState(null);
  const [size, setSize] = useState("normal");

  useEffect(() => {
    const getSize = () =>
      setSize(window.innerWidth < 480 ? "compact" : "normal");
    getSize();
    window.addEventListener("resize", getSize);
    return () => window.removeEventListener("resize", getSize);
  }, []);

  const sendEmail = (e) => {
    e.preventDefault();

    if (formRef.current.subject.value) {
      return;
    }

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      )
      .then(
        () => {
          setEmail(formRef.current.email.value);
          console.log("success");
          document.getElementById("success_modal").showModal();
          if (turnstileRef.current) {
            turnstileRef.current.reset();
          }
          formRef.current.reset();
        },
        (error) => {
          console.log("Error: " + error);
          document.getElementById("error_modal").showModal();
        },
      );
  };

  return { email, token, setToken, size, sendEmail, formRef, turnstileRef };
};

export default useContact;
