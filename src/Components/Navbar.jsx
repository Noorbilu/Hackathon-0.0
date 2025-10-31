import React from 'react';
import { Link } from 'react-router';

const Navbar = () => {
    return (
        <div>
          <Link to="/auth/login"><button className="btn btn-soft">login</button></Link>
          <Link to="/auth/register"><button className="btn btn-soft">register</button></Link>
        </div>
    );
};

export default Navbar;