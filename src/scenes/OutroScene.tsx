import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {Lockup} from '../components/Lockup';
import {COLORS, SANS_FONT} from '../theme';

const EASE_OUT = Easing.bezier(0.16, 1, 0.3, 1);

export const OutroScene = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  const urlP = interpolate(frame, [16, 32], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_OUT,
  });

  const fadeOut = interpolate(
    frame,
    [durationInFrames - 14, durationInFrames],
    [1, 0],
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
        opacity: fadeOut,
      }}
    >
      <Lockup />
      <div
        style={{
          marginTop: 40,
          overflow: 'hidden',
          paddingBottom: '0.12em',
        }}
      >
        <div
          style={{
            fontFamily: SANS_FONT,
            fontSize: 60,
            fontWeight: 500,
            letterSpacing: '-0.02em',
            lineHeight: 1.0,
            color: COLORS.LIME,
            opacity: urlP,
            translate: `0px ${interpolate(urlP, [0, 1], [100, 0])}%`,
          }}
        >
          skilio.works
        </div>
      </div>
    </AbsoluteFill>
  );
};
