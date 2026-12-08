import {AbsoluteFill} from 'remotion';
import {Camera} from '../components/Camera';
import {WordReveal} from '../components/WordReveal';
import {COLORS} from '../theme';

export const ProfileScene = () => {
  return (
    <AbsoluteFill style={{backgroundColor: COLORS.BG}}>
      <Camera
        src="screenshots/profile.png"
        keys={[
          {f: 0, s: 2.0, fx: 0.26, fy: 0.19, tx: 0.5, ty: 0.42},
          {f: 110, s: 1.1, fx: 0.5, fy: 0.5, tx: 0.5, ty: 0.5},
        ]}
      >
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            height: '55%',
            background:
              'linear-gradient(to top, #0A0E01 0%, rgba(10,14,1,0.85) 35%, transparent 100%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: 120,
            bottom: 110,
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          <WordReveal text="Real portfolios." fontSize={92} delay={14} />
          <WordReveal text="Verified reviews." fontSize={92} delay={26} />
        </div>
      </Camera>
    </AbsoluteFill>
  );
};
