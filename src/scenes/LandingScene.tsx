import {AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {WordReveal} from '../components/WordReveal';
import {COLORS} from '../theme';

const EASE_OUT = Easing.bezier(0.16, 1, 0.3, 1);
const EASE_PUSH = Easing.bezier(0.45, 0, 0.15, 1);

export const LandingScene = () => {
  const frame = useCurrentFrame();

  const riseP = interpolate(frame, [0, 45], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_OUT,
  });

  const pushP = interpolate(frame, [50, 135], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_PUSH,
  });

  const riseY = interpolate(riseP, [0, 1], [320, 0]);
  const rotateX = interpolate(riseP, [0, 1], [32, 0]);
  const riseScale = interpolate(riseP, [0, 1], [0.92, 1]);

  const pushScale = interpolate(pushP, [0, 1], [1, 1.18]);
  const pushY = interpolate(pushP, [0, 1], [0, -260]);
  const radius = interpolate(pushP, [0, 1], [20, 0]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.BG,
        overflow: 'hidden',
      }}
    >
      {/* Headline */}
      <div
        style={{
          position: 'absolute',
          top: 110,
          left: 120,
          right: 120,
          display: 'flex',
          justifyContent: 'center',
          zIndex: 2,
        }}
      >
        <WordReveal
          text="All in one place."
          fontSize={96}
          delay={4}
          exitAt={78}
          align="center"
        />
      </div>

      {/* Perspective card -> full-bleed push */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          perspective: '2200px',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: 120,
            top: 260,
            width: 1680,
            height: 945,
            borderRadius: radius,
            overflow: 'hidden',
            border: '1px solid rgba(255, 255, 255, 0.10)',
            transformOrigin: '50% 0%',
            transform: `translateY(${riseY + pushY}px) rotateX(${rotateX}deg) scale(${riseScale * pushScale})`,
          }}
        >
          <Img
            src={staticFile('screenshots/landing.png')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
