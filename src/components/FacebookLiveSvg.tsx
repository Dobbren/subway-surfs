import React, { useId } from "react";

export type ReactionType = "like" | "love" | "care" | "wow";

export const REACTION_META: Record<
  ReactionType,
  { label: string; color: string }
> = {
  like: { label: "Gosto", color: "#1877F2" },
  love: { label: "Adoro", color: "#E41E3F" },
  care: { label: "Força", color: "#F7B125" },
  wow: { label: "Uau", color: "#F7B125" },
};

interface ReactionBadgeProps {
  type: ReactionType;
  size?: number;
  className?: string;
}

export const ReactionBadge: React.FC<ReactionBadgeProps> = ({
  type,
  size = 28,
  className = "",
}) => {
  const uid = useId().replace(/:/g, "");

  if (type === "like") {
    const gradId = `fb-like-grad-${uid}`;
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 28 28"
        className={`fb-reaction-svg ${className}`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#378FE9" />
            <stop offset="100%" stopColor="#1877F2" />
          </linearGradient>
        </defs>
        <circle cx="14" cy="14" r="14" fill={`url(#${gradId})`} />
        <path
          d="M8.4 13.2h2.2v7.2H8.4a.8.8 0 0 1-.8-.8v-5.6a.8.8 0 0 1 .8-.8Zm3.4-.3 2.5-5.1c.3-.6 1-.9 1.6-.6.6.3.9.9.7 1.6l-.6 2.8h3.7c1 0 1.8.9 1.6 1.9l-.9 5c-.2.9-.9 1.6-1.8 1.6h-6.8v-7.2Z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  if (type === "love") {
    const gradId = `fb-love-grad-${uid}`;
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 28 28"
        className={`fb-reaction-svg ${className}`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FF5A79" />
            <stop offset="100%" stopColor="#E41E3F" />
          </linearGradient>
        </defs>
        <circle cx="14" cy="14" r="14" fill={`url(#${gradId})`} />
        <path
          d="M14 21.1s-6.3-4.1-6.3-8.5c0-2 1.5-3.6 3.5-3.6 1.2 0 2.2.6 2.8 1.5.6-.9 1.6-1.5 2.8-1.5 2 0 3.5 1.6 3.5 3.6 0 4.4-6.3 8.5-6.3 8.5Z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  if (type === "care") {
    const gradId = `fb-care-grad-${uid}`;
    const heartGrad = `fb-care-heart-${uid}`;
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 28 28"
        className={`fb-reaction-svg ${className}`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFE066" />
            <stop offset="100%" stopColor="#F7B125" />
          </linearGradient>
          <linearGradient id={heartGrad} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FF5A79" />
            <stop offset="100%" stopColor="#E41E3F" />
          </linearGradient>
        </defs>
        <circle cx="14" cy="14" r="14" fill={`url(#${gradId})`} />
        {/* Eyes & caring brows */}
        <path
          d="M8.5 8.8c.9-.5 1.9-.6 2.7-.2M16.8 8.6c.8-.4 1.8-.3 2.7.2"
          stroke="#4B3208"
          strokeWidth="1.2"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="10.2" cy="11.2" r="1.25" fill="#2A1D06" />
        <circle cx="17.8" cy="11.2" r="1.25" fill="#2A1D06" />
        {/* Soft smile */}
        <path
          d="M11.6 13.5c1.4.9 3.4.9 4.8 0"
          stroke="#2A1D06"
          strokeWidth="1.25"
          strokeLinecap="round"
          fill="none"
        />
        {/* Hugged red heart */}
        <path
          d="M14 24.4s-4.7-3-4.7-6.1c0-1.4 1.1-2.5 2.5-2.5.9 0 1.7.5 2.2 1.2.5-.7 1.3-1.2 2.2-1.2 1.4 0 2.5 1.1 2.5 2.5 0 3.1-4.7 6.1-4.7 6.1Z"
          fill={`url(#${heartGrad})`}
        />
        {/* Hugging hands */}
        <path
          d="M7.6 18.2c.9-1 2.4-.7 3.2.2.7.8.4 2.1-.6 2.6-1 .5-2.4.1-2.8-.9-.2-.6-.2-1.4.2-1.9ZM20.4 18.2c-.9-1-2.4-.7-3.2.2-.7.8-.4 2.1.6 2.6 1 .5 2.4.1 2.8-.9.2-.6.2-1.4-.2-1.9Z"
          fill="#F5A623"
          stroke="#C97D0C"
          strokeWidth="0.6"
        />
      </svg>
    );
  }

  // wow
  const gradId = `fb-wow-grad-${uid}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      className={`fb-reaction-svg ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFE066" />
          <stop offset="100%" stopColor="#F7B125" />
        </linearGradient>
      </defs>
      <circle cx="14" cy="14" r="14" fill={`url(#${gradId})`} />
      <path
        d="M8.5 8.5c.8-.8 2-.9 2.9-.3M16.6 8.2c.9-.6 2.1-.5 2.9.3"
        stroke="#4B3208"
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
      />
      <ellipse cx="10.2" cy="12" rx="1.4" ry="1.9" fill="#2A1D06" />
      <ellipse cx="17.8" cy="12" rx="1.4" ry="1.9" fill="#2A1D06" />
      <ellipse cx="14" cy="18.6" rx="2.7" ry="3.7" fill="#2A1D06" />
    </svg>
  );
};

export const SearchIcon: React.FC = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="11" cy="11" r="7" stroke="#050505" strokeWidth="2.4" />
    <path d="m16.5 16.5 4.2 4.2" stroke="#050505" strokeWidth="2.4" strokeLinecap="round" />
  </svg>
);

export const MenuIcon: React.FC = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M4 6h16M4 12h16M4 18h16"
      stroke="#050505"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
  </svg>
);

export const VerifiedBadgeIcon: React.FC<{ size?: number }> = ({ size = 14 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    className="inline-block align-middle shrink-0"
    aria-label="Verificado"
  >
    <circle cx="8" cy="8" r="8" fill="#1877F2" />
    <path
      d="M6.8 11.2 4.1 8.5l1.1-1.1 1.6 1.6 4-4 1.1 1.1-5.1 5.1Z"
      fill="#FFFFFF"
    />
  </svg>
);

export const GlobeIcon: React.FC = () => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 16 16"
    className="inline-block align-middle"
    aria-hidden="true"
  >
    <path
      d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1Zm4.9 6h-2a10.4 10.4 0 0 0-.9-3.7A5.5 5.5 0 0 1 12.9 7ZM8 2.6c.8 1 1.4 2.6 1.6 4.4H6.4C6.6 5.2 7.2 3.6 8 2.6ZM5.9 3.3A10.4 10.4 0 0 0 5 7H3a5.5 5.5 0 0 1 2.9-3.7ZM3.1 9h2c.1 1.4.4 2.7.9 3.7A5.5 5.5 0 0 1 3.1 9Zm4.9 4.4c-.8-1-1.4-2.6-1.6-4.4h3.2c-.2 1.8-.8 3.4-1.6 4.4Zm2-.7c.5-1 .8-2.3.9-3.7h2a5.5 5.5 0 0 1-2.9 3.7Z"
      fill="#65676B"
    />
  </svg>
);

export const EyeIcon: React.FC = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12Z"
      stroke="#FFFFFF"
      strokeWidth="2"
    />
    <circle cx="12" cy="12" r="3" fill="#FFFFFF" />
  </svg>
);

export const ThumbOutlineIcon: React.FC<{ color?: string }> = ({ color = "#65676B" }) => (
  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M7 11v9H4a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1h3Zm3-1 3.2-6.1a1.5 1.5 0 0 1 2.7 1L15 9h4.6a2 2 0 0 1 2 2.4l-1.3 7A2 2 0 0 1 18.3 20H10V10Z"
      stroke={color}
      strokeWidth="1.9"
      strokeLinejoin="round"
    />
  </svg>
);

export const CommentOutlineIcon: React.FC = () => (
  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M20 12c0 4.1-3.6 7.5-8 7.5-1.3 0-2.6-.3-3.7-.8L4 20l1.1-3.6C4.4 15.1 4 13.6 4 12c0-4.1 3.6-7.5 8-7.5s8 3.4 8 7.5Z"
      stroke="#65676B"
      strokeWidth="1.9"
      strokeLinejoin="round"
    />
  </svg>
);

export const ShareOutlineIcon: React.FC = () => (
  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M14 5l6 6-6 6v-3.5C8.5 13.5 5.2 15.4 4 19c.7-5 3.6-9.5 10-10.5V5Z"
      stroke="#65676B"
      strokeWidth="1.9"
      strokeLinejoin="round"
    />
  </svg>
);

export const SendArrowIcon: React.FC<{ active?: boolean }> = ({ active = true }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M3.4 20.4 21 12 3.4 3.6l.1 6.7 11.4 1.7-11.4 1.7-.1 6.7Z"
      fill={active ? "#1877F2" : "#BCC0C4"}
    />
  </svg>
);

export const WhatsAppIcon: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2Z"
      fill="#FFFFFF"
      fillOpacity="0.2"
    />
    <path
      d="M16.9 14.3c-.3-.2-1.6-.8-1.9-.9-.3-.1-.4-.2-.6.1-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1-.3-.2-1.2-.4-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.2-.6-1.5-.8-2-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.2.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.6-.7 1.8-1.3.2-.6.2-1.2.2-1.3-.1-.1-.3-.2-.6-.3Z"
      fill="#FFFFFF"
    />
  </svg>
);
