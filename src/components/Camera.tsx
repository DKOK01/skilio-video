import type {CSSProperties, ReactNode} from 'react';
import {AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {HEIGHT, WIDTH} from '../theme';

export type CameraKey = {
  readonly f: number;
  readonly s: number;
  readonly fx: number;
  readonly fy: number;
  readonly tx: number;
  readonly ty: number;
};

type CameraProps = {
  readonly src: string;
  readonly keys: readonly CameraKey[];
  readonly children?: ReactNode;
  readonly style?: CSSProperties;
};

const CAMERA_EASE = Easing.bezier(0.45, 0, 0.15, 1);

export const Camera = ({src, keys, children, style}: CameraProps) => {
  const frame = useCurrentFrame();

  const frames = keys.map((k) => k.f);
  const opts = {
    easing: CAMERA_EASE,
    extrapolateLeft: 'clamp' as const,
    extrapolateRight: 'clamp' as const,
  };

  const s = interpolate(
    frame,
    frames,
    keys.map((k) => k.s),
    opts,
  );
  const fx = interpolate(
    frame,
    frames,
    keys.map((k) => k.fx),
    opts,
  );
  const fy = interpolate(
    frame,
    frames,
    keys.map((k) => k.fy),
    opts,
  );
  const tx = interpolate(
    frame,
    frames,
    keys.map((k) => k.tx),
    opts,
  );
  const ty = interpolate(
    frame,
    frames,
    keys.map((k) => k.ty),
    opts,
  );

  const rawLeft = tx * WIDTH - s * fx * WIDTH;
  const rawTop = ty * HEIGHT - s * fy * HEIGHT;

  const left = Math.min(0, Math.max(WIDTH - s * WIDTH, rawLeft));
  const top = Math.min(0, Math.max(HEIGHT - s * HEIGHT, rawTop));

  return (
    <AbsoluteFill style={{overflow: 'hidden', ...style}}>
      <Img
        src={staticFile(src)}
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: WIDTH,
          height: HEIGHT,
          transformOrigin: '0 0',
          translate: `${left}px ${top}px`,
          scale: `${s}`,
        }}
      />
      {children}
    </AbsoluteFill>
  );
};
