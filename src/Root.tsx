import {Composition} from 'remotion';
import {SkilioShowcase} from './SkilioShowcase';
import {FPS, HEIGHT, TOTAL_FRAMES, WIDTH} from './theme';

export const RemotionRoot = () => {
  return (
    <Composition
      id="SkilioShowcase"
      component={SkilioShowcase}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
