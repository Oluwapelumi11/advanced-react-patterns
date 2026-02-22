import React from 'react';

interface NavBarProps {
  style?: React.CSSProperties;
  children?: React.ReactNode;
}



const NavBar: React.FC<NavBarProps> = ({style, children}) => {
  return (
    <nav style={style}>
      {children}
    </nav>
  )
}

export default NavBar;