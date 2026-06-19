function Footer(){
  return (
    <footer className="bg-gray-900 text-gray-400 py-4 border-t border-yellow-300">
      <div className="text-center text-sm">
        {new Date().getFullYear()} <span className="text-blue-400 font-semibold">NoteKeeper</span>.All right reserved.
      </div>
    </footer>
  );
}

export default Footer;
