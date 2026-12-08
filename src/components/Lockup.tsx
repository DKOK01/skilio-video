import {Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLORS, SANS_FONT} from '../theme';
import {SkilioLogo} from './SkilioLogo';

const WORD_EASE = Easing.bezier(0.16, 1, 0.3, 1);

export const Lockup = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const logoSpring = spring({
    fps,
    frame,
    config: {damping: 14},
  });

  const wordP = interpolate(frame, [8, 24], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: WORD_EASE,
  });

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 28,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: interpolate(logoSpring, [0, 1], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
          scale: `${interpolate(logoSpring, [0, 1], [0.6, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })}`,
          rotate: `${interpolate(logoSpring, [0, 1], [-10, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })}deg`,
        }}
      >
        <SkilioLogo size={110} color={COLORS.LIME} />
      </div>

      <div
        style={{
          overflow: 'hidden',
          paddingBottom: '0.1em',
          marginBottom: '-0.1em',
        }}
      >
        <span
          style={{
            display: 'inline-block',
            fontFamily: SANS_FONT,
            fontSize: 150,
            fontWeight: 650,
            letterSpacing: '-0.045em',
            lineHeight: 1.0,
            color: COLORS.TEXT,
            opacity: wordP,
            translate: `${interpolate(wordP, [0, 1], [-60, 0])}px 0px`,
          }}
        >
          Skilio
        </span>
      </div>
    </div>
  );
};
