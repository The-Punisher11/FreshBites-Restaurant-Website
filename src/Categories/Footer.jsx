function Footer() {
  function handelChange(e) {
    console.log(e.target.value);
  }

  return (
    <footer className="border-t border-[#e5e7eb] bg-[#f8f4f0] h-16 flex items-center justify-center text-gray-600 mt-12">
      <p>FreshBites</p>
    
    </footer>
  );
}

export default Footer;