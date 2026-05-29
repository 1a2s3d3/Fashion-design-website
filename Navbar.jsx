function Navbar({
  links,
  menuOpen,
  setMenuOpen,
  handleClick,
}) {
  return (
    <nav className="navbar navbar-dark bg-dark fixed-top px-3 px-md-5">

      {/* BRAND */}
      <span className="navbar-brand text-warning fw-bold">
        Naija Fashion
      </span>

      {/* TOGGLER */}
      <button
        className="navbar-toggler border-warning d-block d-md-none"
        type="button"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      {/* MENU */}
      <div
        className={`
          w-100 mt-2
          flex flex-col md:flex-row
          gap-2 md:gap-3
          align-items-start align-items-md-center
          ${menuOpen ? "d-flex" : "d-none d-md-flex"}
        `}
      >
        {links.map((link) => (
          <button
            key={link}
            onClick={() => handleClick(link)}
            className="
              btn text-warning fw-bold
              text-start md:text-center
            "
          >
            {link}
          </button>
        ))}
      </div>

    </nav>
  );
}

export default Navbar;