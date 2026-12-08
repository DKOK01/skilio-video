import {Audio} from '@remotion/media';
import {AbsoluteFill, Sequence, interpolate, staticFile} from 'remotion';
import {ChatScene} from './scenes/ChatScene';
import {DiscoveryScene} from './scenes/DiscoveryScene';
import {DualRoleScene} from './scenes/DualRoleScene';
import {HookScene} from './scenes/HookScene';
import {LandingScene} from './scenes/LandingScene';
import {OutroScene} from './scenes/OutroScene';
import {ProfileScene} from './scenes/ProfileScene';
import {RevealScene} from './scenes/RevealScene';
import {COLORS, MUSIC_TRIM_FRAMES} from './theme';

export const SkilioShowcase = () => {
  return (
    <AbsoluteFill style={{backgroundColor: COLORS.BG}}>
      <Audio
        src={staticFile('music.mp3')}
        trimBefore={MUSIC_TRIM_FRAMES}
        volume={(f) =>
          interpolate(f, [0, 15, 900, 959], [0, 0.9, 0.9, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })
        }
      />

      <Sequence from={0} durationInFrames={96} name="S1 Hook">
        <HookScene />
      </Sequence>

      <Sequence from={96} durationInFrames={69} name="S2 Reveal">
        <RevealScene />
      </Sequence>

      <Sequence from={165} durationInFrames={135} name="S3 Landing">
        <LandingScene />
      </Sequence>

      <Sequence from={300} durationInFrames={180} name="S4 Discovery">
        <DiscoveryScene />
      </Sequence>

      <Sequence from={480} durationInFrames={135} name="S5 Profile">
        <ProfileScene />
      </Sequence>

      <Sequence from={615} durationInFrames={165} name="S6 DualRole">
        <DualRoleScene />
      </Sequence>

      <Sequence from={780} durationInFrames={105} name="S7 Chat">
        <ChatScene />
      </Sequence>

      <Sequence from={885} durationInFrames={75} name="S8 Outro">
        <OutroScene />
      </Sequence>
    </AbsoluteFill>
  );
};
