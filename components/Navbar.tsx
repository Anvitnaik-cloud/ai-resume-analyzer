import React from 'react';
import { Link } from 'react-router';

const Navbar = () => {
  return (
	<nav className="navbar">
	  <Link to="/">
	  <p className="txt-2xl font-bold">Hired</p>
	  </Link>
	  <Link to="/upload" className="primary-button w-fit">
	  	upload resume
	  </Link>

	</nav>
  )
}

export default Navbar;