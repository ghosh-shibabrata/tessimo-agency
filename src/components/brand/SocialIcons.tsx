"use client";

import React from "react";

interface SocialIconProps {
  className?: string;
  size?: number;
  branded?: boolean;
}

/** Official WhatsApp speech-bubble + telephone handset silhouette */
export function WhatsAppLogo({ className = "", size = 16, branded = true }: SocialIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12.04 2C6.51 2 2.02 6.49 2.02 12.02C2.02 13.79 2.48 15.51 3.36 17.03L2 22L7.09 20.66C8.56 21.46 10.28 21.88 12.04 21.88C17.57 21.88 22.06 17.39 22.06 11.86C22.06 9.19 21.02 6.68 19.13 4.79C17.24 2.9 14.72 2 12.04 2ZM17.85 16.07C17.61 16.75 16.43 17.37 15.86 17.46C15.35 17.54 14.7 17.57 13.99 17.35C13.55 17.21 12.99 17.02 12.27 16.71C9.24 15.4 7.26 12.35 7.11 12.15C6.96 11.95 5.88 10.51 5.88 9.02C5.88 7.53 6.66 6.8 6.94 6.5C7.22 6.2 7.55 6.12 7.75 6.12C7.95 6.12 8.15 6.12 8.33 6.13C8.52 6.14 8.77 6.06 9.02 6.66C9.27 7.27 9.88 8.77 9.96 8.92C10.03 9.07 10.08 9.25 9.98 9.45C9.88 9.65 9.83 9.77 9.68 9.95C9.53 10.12 9.36 10.34 9.23 10.47C9.08 10.62 8.92 10.78 9.1 11.08C9.27 11.38 9.88 12.37 10.78 13.17C11.93 14.19 12.9 14.51 13.2 14.66C13.5 14.81 13.68 14.78 13.86 14.58C14.03 14.38 14.61 13.71 14.81 13.41C15.01 13.11 15.21 13.16 15.49 13.26C15.77 13.36 17.26 14.09 17.56 14.24C17.86 14.39 18.06 14.47 18.14 14.59C18.21 14.72 18.21 15.39 17.85 16.07Z"
        fill={branded ? "#25D366" : "currentColor"}
      />
    </svg>
  );
}

/** Official Instagram squircle camera emblem */
export function InstagramLogo({ className = "", size = 16, branded = true }: SocialIconProps) {
  const gradId = "ig-brand-grad";
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {branded && (
        <defs>
          <linearGradient id={gradId} x1="2" y1="22" x2="22" y2="2" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F58529" />
            <stop offset="50%" stopColor="#DD2A7B" />
            <stop offset="100%" stopColor="#8134AF" />
          </linearGradient>
        </defs>
      )}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M7.5 2H16.5C19.54 2 22 4.46 22 7.5V16.5C22 19.54 19.54 22 16.5 22H7.5C4.46 22 2 19.54 2 16.5V7.5C2 4.46 4.46 2 7.5 2ZM16.5 3.9H7.5C5.51 3.9 3.9 5.51 3.9 7.5V16.5C3.9 18.49 5.51 20.1 7.5 20.1H16.5C18.49 20.1 20.1 18.49 20.1 16.5V7.5C20.1 5.51 18.49 3.9 16.5 3.9ZM12 7.1C14.71 7.1 16.9 9.29 16.9 12C16.9 14.71 14.71 16.9 12 16.9C9.29 16.9 7.1 14.71 7.1 12C7.1 9.29 9.29 7.1 12 7.1ZM12 9C10.34 9 9 10.34 9 12C9 13.66 10.34 15 12 15C13.66 15 15 13.66 15 12C15 10.34 13.66 9 12 9ZM18.45 6.8C18.45 7.49 17.89 8.05 17.2 8.05C16.51 8.05 15.95 7.49 15.95 6.8C15.95 6.11 16.51 5.55 17.2 5.55C17.89 5.55 18.45 6.11 18.45 6.8Z"
        fill={branded ? `url(#${gradId})` : "currentColor"}
      />
    </svg>
  );
}

/** Official Facebook circular 'f' mark */
export function FacebookLogo({ className = "", size = 16, branded = true }: SocialIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M22 12C22 6.48 17.52 2 12 2C6.48 2 2 6.48 2 12C2 16.84 5.44 20.87 10 21.8V15H8V12H10V9.5C10 7.57 11.57 6 13.5 6H16V9H14C13.45 9 13 9.45 13 10V12H16V15H13V21.95C18.05 21.45 22 17.19 22 12Z"
        fill={branded ? "#1877F2" : "currentColor"}
      />
    </svg>
  );
}

/** Official X (formerly Twitter) double-stroke mark */
export function XLogo({ className = "", size = 15, branded = false }: SocialIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M18.244 2.25H21.552L14.325 10.51L22.827 21.75H16.17L10.956 14.933L4.99 21.75H1.68L9.41 12.915L1.254 2.25H8.08L12.793 8.481L18.244 2.25ZM17.083 19.77H18.916L7.084 4.126H5.117L17.083 19.77Z"
        fill={branded ? "#FFFFFF" : "currentColor"}
      />
    </svg>
  );
}
