import {AbsoluteFill} from 'remotion';
import {Camera} from '../components/Camera';
import {WordReveal} from '../components/WordReveal';
import {COLORS} from '../theme';

export const ChatScene = () => {
  return (
    <AbsoluteFill style={{backgroundColor: COLORS.BG}}>
      <Camera
        src="screenshots/chat.png"
        keys={[
          {f: 0, s: 1.4, fx: 0.6, fy: 0.56, tx: 0.5, ty: 0.45},
          {f: 105, s: 1.55, fx: 0.6, fy: 0.56, tx: 0.5, ty: 0.45},
        ]}
      >
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            height: '45%',
            background:
              'linear-gradient(to top, #0A0E01 0%, rgba(10,14,1,0.85) 35%, transparent 100%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: 120,
            right: 120,
            bottom: 110,
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <WordReveal
            text="Message in real time."
            fontSize={96}
            delay={8}
            align="center"
          />
        </div>
      </Camera>
    </AbsoluteFill>
  );
};
