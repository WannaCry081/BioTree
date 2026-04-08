import type { CSSProperties, PropsWithChildren, SVGProps } from "react";
import { cn } from "@/lib/utils";

export interface DeviceFrameProps
  extends SVGProps<SVGSVGElement>, PropsWithChildren {
  screenClassName?: string;
}

interface DeviceScreenProps extends PropsWithChildren {
  clipPathId: string;
  height: number;
  safeTop?: number;
  screenClassName?: string;
  width: number;
  x: number;
  y: number;
}

export function DeviceScreen({
  children,
  clipPathId,
  height,
  safeTop = 0,
  screenClassName,
  width,
  x,
  y,
}: DeviceScreenProps) {
  if (!children) {
    return null;
  }

  const style: React.CSSProperties = {
    // @ts-expect-error -- allow custom CSS variable
    "--phone-safe-top": `${safeTop}px`,
  };

  return (
    <foreignObject
      x={x}
      y={y}
      width={width}
      height={height}
      clipPath={`url(#${clipPathId})`}
    >
      <div
        className={cn("relative size-full overflow-hidden", screenClassName)}
        style={style}
      >
        <div className="relative z-10 size-full">{children}</div>
      </div>
    </foreignObject>
  );
}
