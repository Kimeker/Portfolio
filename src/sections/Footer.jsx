const Footer = () => {
  return (
    <footer className="bg-black text-white py-10">
      <div className="max-w-6xl mx-auto px-5">
        
        <div className="flex flex-col md:flex-row justify-between items-center mt-8">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Kim Eker. Alla rättigheter förbehållna.
          </p>
          <div className="flex space-x-4 mt-6 md:mt-0">
            <a
              href="https://github.com/Kimeker"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition duration-300"
            >
              <i className="fab fa-github text-3xl"></i>
            </a>
            <a
              href="https://www.linkedin.com/in/kim-eker-257b921b1/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition duration-300"
            >
              <i className="fab fa-linkedin text-3xl"></i>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;