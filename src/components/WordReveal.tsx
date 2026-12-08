import {Easing, interpolate, useCurrentFrame} from 'remotion';
import {COLORS, SANS_FONT} from '../theme';

const EASE_OUT = Easing.bezier(0.16, 1, 0.3, 1);

export type WordRevealProps = {
  readonly text: string;
  readonly fontSize: number;
  readonly delay?: number;
  readonly exitAt?: number;
  readonly color?: string;
  readonly align?: 'left' | 'center' | 'right';
  readonly accentWords?: readonly string[];
  readonly stagger?: number;
  readonly lineHeight?: number;
};

export const WordReveal = ({
  text,
  fontSize,
  delay = 0,
  exitAt,
  color = COLORS.TEXT,
  align = 'left',
  accentWords = [],
  stagger = 4,
  lineHeight = 1.0,
}: WordRevealProps) => {
  const frame = useCurrentFrame();
  const words = text.split(' ');

  const exitProgress =
    exitAt !== undefined
      ? interpolate(frame, [exitAt, exitAt + 8], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 0;

  const exitOpacity = 1 - exitProgress;
  const exitBlur = exitProgress * 10;

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent:
          align === 'center'
            ? 'center'
            : align === 'right'
              ? 'flex-end'
              : 'flex-start',
        gap: `0 ${Math.round(fontSize * 0.24)}px`,
        fontFamily: SANS_FONT,
        fontSize,
        fontWeight: 600,
        letterSpacing: '-0.045em',
        lineHeight,
        opacity: exitOpacity,
        filter: exitBlur > 0.05 ? `blur(${exitBlur}px)` : undefined,
      }}
    >
      {words.map((word, idx) => {
        const start = delay + idx * stagger;
        const p = interpolate(frame, [start, start + 14], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: EASE_OUT,
        });

        const isAccent = accentWords.includes(word);

        return (
          <span
            key={`${word}-${idx}`}
            style={{
              display: 'inline-block',
              overflow: 'hidden',
              paddingBottom: '0.12em',
              marginBottom: '-0.12em',
            }}
          >
            <span
              style={{
                display: 'inline-block',
                color: isAccent ? COLORS.LIME : color,
                translate: `0px ${interpolate(p, [0, 1], [105, 0])}%`,
              }}
            >
              {word}
            </span>
          </span>
        );
      })}
    </div>
  );
};
