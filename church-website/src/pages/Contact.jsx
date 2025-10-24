function Contact() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-center">Contact Us</h1>
      <p className="text-center mt-4">We'd love to hear from you. Reach out to us anytime.</p>
      <form className="bg-blue-900 text-yellow-400 p-8 rounded-lg shadow-lg max-w-lg mx-auto animate-fadeIn">
        <h2 className="text-3xl font-bold mb-6 text-yellow-300">Contact Us</h2>
        <div className="mb-4">
          <label className="block mb-2 text-yellow-200" htmlFor="name">Name</label>
          <input className="w-full p-3 rounded bg-yellow-100 text-blue-900 focus:outline-none focus:ring-2 focus:ring-yellow-400" type="text" id="name" name="name" required />
        </div>
        <div className="mb-4">
          <label className="block mb-2 text-yellow-200" htmlFor="email">Email</label>
          <input className="w-full p-3 rounded bg-yellow-100 text-blue-900 focus:outline-none focus:ring-2 focus:ring-yellow-400" type="email" id="email" name="email" required />
        </div>
        <div className="mb-4">
          <label className="block mb-2 text-yellow-200" htmlFor="message">Message</label>
          <textarea className="w-full p-3 rounded bg-yellow-100 text-blue-900 focus:outline-none focus:ring-2 focus:ring-yellow-400" id="message" name="message" rows="5" required></textarea>
        </div>
        <button type="submit" className="bg-yellow-400 text-blue-900 font-bold py-3 px-6 rounded hover:bg-yellow-300 transition-colors duration-200">Send Message</button>
      </form>
    </div>
  );
}

export default Contact;