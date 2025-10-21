import { useForm } from "react-hook-form";
import { FiMail, FiUser, FiMessageSquare } from "react-icons/fi";

function Contact() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const handleContact = (data) => {
    console.log("Contact Form:", data);
    alert("Thank you for contacting us! We will get back to you soon.");
  };

  return (
    <div className="bg-gray-50 min-h-screen flex items-center justify-center px-4 py-12">
      <div className="bg-white p-8 rounded-lg shadow-lg max-w-xl w-full">
        {/* Heading */}
        <h2 className="text-3xl font-bold text-center text-orange-600 mb-6">
          Contact Us
        </h2>
        <p className="text-gray-600 text-center mb-8">
          Have a question, feedback, or just want to say hi? We'd love to hear from you!
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit(handleContact)} className="space-y-6">
          {/* Full Name */}
          <div>
            <label htmlFor="name" className="block mb-1 font-medium text-gray-700">
              <div className="flex items-center gap-2">
                <FiUser /> Full Name
              </div>
            </label>
            <input
              type="text"
              id="name"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
              {...register("name", {
                required: "Name is required",
                minLength: {
                  value: 3,
                  message: "Name must be at least 3 characters",
                },
              })}
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block mb-1 font-medium text-gray-700">
              <div className="flex items-center gap-2">
                <FiMail /> Email
              </div>
            </label>
            <input
              type="email"
              id="email"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: "Invalid email address",
                },
              })}
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
            )}
          </div>

          {/* Message */}
          <div>
            <label htmlFor="message" className="block mb-1 font-medium text-gray-700">
              <div className="flex items-center gap-2">
                <FiMessageSquare /> Message
              </div>
            </label>
            <textarea
              id="message"
              rows="5"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none"
              {...register("message", {
                required: "Message cannot be empty",
              })}
            ></textarea>
            {errors.message && (
              <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>
            )}
          </div>

          {/* Submit Button */}
          <div>
            <button
              type="submit"
              className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-300"
            >
              Send Message
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Contact;
