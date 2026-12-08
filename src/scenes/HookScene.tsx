import {AbsoluteFill} from 'remotion';
import {WordReveal} from '../components/WordReveal';
import {COLORS} from '../theme';

export const HookScene = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.BG,
        padding: '100px 120px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
      }}
    >
      <WordReveal
        text="Hiring shouldn’t"
        fontSize={150}
        delay={6}
        stagger={6}
        exitAt={84}
        align="center"
      />
      <WordReveal
        text="be messy."
        fontSize={150}
        delay={18}
        stagger={6}
        exitAt={84}
        align="center"
      />
    </AbsoluteFill>
  );
};
