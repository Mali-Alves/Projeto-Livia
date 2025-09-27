export default function Mascot({ size = 32 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="64" height="64" rx="12" fill="#6C63FF" />
      <path
        d="M20 24C20 22.8954 20.8954 22 22 22H42C43.1046 22 44 22.8954 44 24V36C44 37.1046 43.1046 38 42 38H32L26 44V38H22C20.8954 38 20 37.1046 20 36V24Z"
        fill="white"
      />
      <rect x="24" y="27" width="16" height="2.5" rx="1.25" fill="#6C63FF" />
      <rect x="24" y="31" width="10" height="2.5" rx="1.25" fill="#6C63FF" />
    </svg>
  );
}
