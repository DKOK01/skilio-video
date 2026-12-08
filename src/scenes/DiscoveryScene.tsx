import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {Camera} from '../components/Camera';
import {COLORS, SANS_FONT} from '../theme';

const EASE_SNAP = Easing.bezier(0.16, 1, 0.3, 1);

const SNAP_WORDS = [
  {word: 'Search.', start: 0, end: 15, lime: false},
  {word: 'Filter.', start: 15, end: 30, lime: false},
  {word: 'Hire.', start: 30, end: 48, lime: true},
] as const;

export const DiscoveryScene = () => {
  const frame = useCurrentFrame();

  const camOpacity = interpolate(frame, [48, 53], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{backgroundColor: COLORS.BG}}>
      {frame < 48 ? (
        <AbsoluteFill
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {SNAP_WORDS.map(({word, start, end, lime}) => {
            if (frame < start || frame >= end) return null;
            const p = interpolate(frame, [start, start + 5], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: EASE_SNAP,
            });
            return (
              <div
                key={word}
                style={{
                  fontFamily: SANS_FONT,
                  fontSize: 180,
                  fontWeight: 600,
                  letterSpacing: '-0.045em',
                  lineHeight: 1.0,
                  color: lime ? COLORS.LIME : COLORS.TEXT,
                  opacity: p,
                  scale: `${interpolate(p, [0, 1], [1.08, 1])}`,
                }}
              >
                {word}
              </div>
            );
          })}
        </AbsoluteFill>
      ) : (
        <Camera
          src="screenshots/discovery.png"
          style={{opacity: camOpacity}}
          keys={[
            {f: 48, s: 1.6, fx: 0.5, fy: 0.285, tx: 0.5, ty: 0.4},
            {f: 180, s: 1.4, fx: 0.57, fy: 0.52, tx: 0.55, ty: 0.5},
          ]}
        />
      )}
    </AbsoluteFill>
  );
};
