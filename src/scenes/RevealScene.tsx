import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {Lockup} from '../components/Lockup';
import {COLORS, SANS_FONT} from '../theme';

const EASE_OUT = Easing.bezier(0.16, 1, 0.3, 1);

export const RevealScene = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  const subP = interpolate(frame, [22, 36], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_OUT,
  });

  const exitP = interpolate(
    frame,
    [durationInFrames - 8, durationInFrames],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    },
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.BG,
        padding: '100px 120px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: 1 - exitP,
        scale: `${1 + exitP * 0.03}`,
      }}
    >
      <Lockup />
      <div
        style={{
          marginTop: 36,
          overflow: 'hidden',
          paddingBottom: '0.12em',
        }}
      >
        <div
          style={{
            fontFamily: SANS_FONT,
            fontSize: 34,
            fontWeight: 500,
            letterSpacing: '-0.02em',
            color: COLORS.TEXT_DIM,
            opacity: subP,
            translate: `0px ${interpolate(subP, [0, 1], [100, 0])}%`,
          }}
        >
          Hire skilled Moroccan freelancers.
        </div>
      </div>
    </AbsoluteFill>
  );
};
