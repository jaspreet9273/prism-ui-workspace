import React, { forwardRef, useState } from "react";

// ─── Types ───────────────────────────────────────────────────────────────────

export type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl" | "2xl";
export type AvatarShape = "circle" | "square";

export type AvatarProps = React.HTMLAttributes<HTMLSpanElement> & {
  /** Image source URL. */
  src?: string;
  /**
   * Alt text for the image.
   * For decorative avatars (name shown nearby), pass empty string.
   * For standalone avatars, describe the person: "Jane Smith".
   */
  alt?: string;
  /** Fallback initials when image fails or is not provided. */
  initials?: string;
  /** Fallback icon ReactNode when no initials. */
  fallbackIcon?: React.ReactNode;
  /** Size token. @default "md" */
  size?: AvatarSize;
  /** Shape variant. @default "circle" */
  shape?: AvatarShape;
  /**
   * Status indicator shown as a dot.
   * "online" | "offline" | "busy" | "away"
   */
  status?: "online" | "offline" | "busy" | "away";
  /** Accessible label for the status dot. */
  statusLabel?: string;
};

// ─── Component ───────────────────────────────────────────────────────────────

/**
 * Avatar — user image with initials and icon fallback.
 *
 * ### Fallback cascade
 * 1. `src` image (if provided and loads successfully)
 * 2. `initials` text (e.g. "JD" from "Jane Doe")
 * 3. `fallbackIcon` ReactNode
 * 4. Generic person silhouette SVG
 *
 * ### Accessibility
 * - Image has `alt` attribute — pass empty string for decorative avatars
 * - Initials fallback is `aria-hidden` when `alt` is provided on the root
 * - Status dot uses `aria-label` via `statusLabel`
 *
 * @example
 * <Avatar src="/jane.jpg" alt="Jane Smith" size="md" />
 * <Avatar initials="JD" size="lg" status="online" statusLabel="Jane is online" />
 * <Avatar alt="" size="sm" /> // decorative — name shown elsewhere
 */
export const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(function Avatar(
  {
    src,
    alt = "",
    initials,
    fallbackIcon,
    size = "md",
    shape = "circle",
    status,
    statusLabel,
    ...props
  },
  ref
) {
  const [imgError, setImgError] = useState(false);
  const showImage = src && !imgError;

  const defaultIcon = (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      data-prism="avatar-icon"
    >
      <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/>
    </svg>
  );

  return (
    <span
      ref={ref}
      data-prism="avatar"
      data-size={size}
      data-shape={shape}
      {...props}
    >
      {showImage ? (
        <img
          src={src}
          alt={alt}
          data-prism="avatar-image"
          onError={() => setImgError(true)}
        />
      ) : initials ? (
        <span aria-hidden={alt ? "true" : undefined} data-prism="avatar-initials">
          {initials}
        </span>
      ) : fallbackIcon ? (
        <span aria-hidden="true" data-prism="avatar-fallback">
          {fallbackIcon}
        </span>
      ) : (
        defaultIcon
      )}

      {status && (
        <span
          data-prism="avatar-status"
          data-status={status}
          aria-label={statusLabel}
          role={statusLabel ? "img" : undefined}
        />
      )}
    </span>
  );
});

// ─── AvatarGroup ──────────────────────────────────────────────────────────────

export type AvatarGroupProps = React.HTMLAttributes<HTMLDivElement> & {
  /**
   * Maximum number of avatars to show before collapsing.
   * @default 4
   */
  max?: number;
  /**
   * Direction avatars stack.
   * @default "ltr"
   */
  direction?: "ltr" | "rtl";
  children: React.ReactNode;
};

/**
 * AvatarGroup — stacks multiple Avatars with overflow count.
 *
 * @example
 * <AvatarGroup max={3}>
 *   <Avatar src="/a.jpg" alt="Alice" />
 *   <Avatar src="/b.jpg" alt="Bob" />
 *   <Avatar src="/c.jpg" alt="Carol" />
 *   <Avatar src="/d.jpg" alt="Dave" />
 * </AvatarGroup>
 * // Shows: Alice, Bob, Carol, +1
 */
export function AvatarGroup({
  max = 4,
  direction = "ltr",
  children,
  ...props
}: AvatarGroupProps) {
  const childArray = React.Children.toArray(children);
  const visible    = childArray.slice(0, max);
  const overflow   = childArray.length - max;

  return (
    <div
      data-prism="avatar-group"
      data-direction={direction}
      role="group"
      {...props}
    >
      {visible}
      {overflow > 0 && (
        <span
          data-prism="avatar"
          data-prism-overflow="true"
          aria-label={`${overflow} more`}
        >
          <span data-prism="avatar-initials" aria-hidden="true">
            +{overflow}
          </span>
        </span>
      )}
    </div>
  );
}
