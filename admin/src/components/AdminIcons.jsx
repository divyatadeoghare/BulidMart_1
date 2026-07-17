import React from 'react';

const IconBase = ({ children, size = 20 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {children}
  </svg>
);

export const DashboardIcon = ({ size }) => (
  <IconBase size={size}>
    <path d="M4 13h6v7H4v-7Zm10-9h6v16h-6V4ZM4 4h6v7H4V4Zm10 9h6v7h-6v-7Z" fill="currentColor" />
  </IconBase>
);

export const AddIcon = ({ size }) => (
  <IconBase size={size}>
    <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </IconBase>
);

export const ProductsIcon = ({ size }) => (
  <IconBase size={size}>
    <path d="M4 7.5 12 4l8 3.5-8 3.5L4 7.5Z" fill="currentColor" />
    <path d="M4 10.5 12 14l8-3.5M4 13.5 12 17l8-3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </IconBase>
);

export const OrdersIcon = ({ size }) => (
  <IconBase size={size}>
    <path d="M6 5h12l1 4v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z" stroke="currentColor" strokeWidth="1.8" />
    <path d="M9 10h6M9 14h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </IconBase>
);

export const SearchIcon = ({ size }) => (
  <IconBase size={size}>
    <circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="1.8" />
    <path d="m16 16 4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </IconBase>
);

export const ThemeIcon = ({ size }) => (
  <IconBase size={size}>
    <path
      d="M20 14.5A7.5 7.5 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="0.5"
    />
  </IconBase>
);

export const RevenueIcon = ({ size }) => (
  <IconBase size={size}>
    <path d="M12 3v18M16 7.5c0-1.7-1.8-3-4-3s-4 1.3-4 3 1.8 3 4 3 4 1.3 4 3-1.8 3-4 3-4-1.3-4-3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </IconBase>
);

export const PendingIcon = ({ size }) => (
  <IconBase size={size}>
    <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.8" />
    <path d="M12 8v4l2.5 1.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </IconBase>
);

export const MenuIcon = ({ size }) => (
  <IconBase size={size}>
    <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </IconBase>
);

export const CloseIcon = ({ size }) => (
  <IconBase size={size}>
    <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </IconBase>
);

export const EditIcon = ({ size }) => (
  <IconBase size={size}>
    <path d="M4 20h4l10-10-4-4L4 16v4Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    <path d="m12 6 4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </IconBase>
);

export const DeleteIcon = ({ size }) => (
  <IconBase size={size}>
    <path d="M5 7h14M9 7V5h6v2m-7 3v7m4-7v7m4-7v7M7 7l1 12h8l1-12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </IconBase>
);

export const ProfileIcon = ({ size }) => (
  <IconBase size={size}>
    <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </IconBase>
);
