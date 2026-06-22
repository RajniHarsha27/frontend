import { cn, getInitials } from "@/lib/utils";

interface UserProfileProps {
  name?: string | null;
  email?: string | null;
  image?: string | null;
  size?: "sm" | "md" | "lg";
  showDetails?: boolean;
  className?: string;
}

const AVATAR_SIZE: Record<NonNullable<UserProfileProps["size"]>, number> = {
  sm: 32,
  md: 40,
  lg: 56,
};

export function UserProfile({
  name,
  email,
  image,
  size = "md",
  showDetails = true,
  className,
}: UserProfileProps) {
  const pixelSize = AVATAR_SIZE[size];

  return (
    <div className={cn("flex items-center gap-3", className)}>
      {image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={image}
          alt={name ?? "User avatar"}
          width={pixelSize}
          height={pixelSize}
          className="rounded-full object-cover ring-2 ring-white dark:ring-slate-800"
          style={{ width: pixelSize, height: pixelSize }}
        />
      ) : (
        <div
          style={{ width: pixelSize, height: pixelSize }}
          className="flex items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white ring-2 ring-white dark:ring-slate-800"
        >
          {getInitials(name)}
        </div>
      )}
      {showDetails && (
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
            {name ?? "Unknown user"}
          </p>
          <p className="truncate text-xs text-slate-500 dark:text-slate-400">
            {email ?? ""}
          </p>
        </div>
      )}
    </div>
  );
}
