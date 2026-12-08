import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {Camera} from '../components/Camera';
import {WordReveal} from '../components/WordReveal';
import {COLORS} from '../theme';

export const DualRoleScene = () => {
  const frame = useCurrentFrame();

  const scrimOpacity = interpolate(frame, [20, 40], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{backgroundColor: COLORS.BG}}>
      <Camera
        src="screenshots/dual-role.png"
        keys={[
          {f: 0, s: 1.0, fx: 0.5, fy: 0.5, tx: 0.5, ty: 0.5},
          {f: 22, s: 1.0, fx: 0.5, fy: 0.5, tx: 0.5, ty: 0.5},
          {f: 85, s: 2.2, fx: 0.79, fy: 0.26, tx: 0.66, ty: 0.5},
          {f: 165, s: 2.28, fx: 0.79, fy: 0.26, tx: 0.66, ty: 0.5},
        ]}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: scrimOpacity,
            background:
              'linear-gradient(to right, #0A0E01 0%, rgba(10,14,1,0.9) 30%, transparent 52%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: 120,
            top: 0,
            bottom: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 10,
          }}
        >
          <WordReveal text="Client." fontSize={100} delay={34} />
          <WordReveal text="Freelancer." fontSize={100} delay={44} />
          <WordReveal
            text="One account."
            fontSize={100}
            delay={56}
            color={COLORS.LIME}
          />
        </div>
      </Camera>
    </AbsoluteFill>
  );
};
