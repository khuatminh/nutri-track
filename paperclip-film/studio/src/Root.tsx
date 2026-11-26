import {Composition} from 'remotion';
import {Film} from './Composition';
import {PaperclipV2, TOTAL} from './v2/Film';
import {PaperclipV3, TOTAL_V3} from './v3/Film';
export const RemotionRoot = () => (
  <>
    <Composition id="Paperclip-Intro" component={Film} durationInFrames={1800} fps={30} width={1920} height={1080} />
    <Composition id="Paperclip-V2" component={PaperclipV2} durationInFrames={TOTAL} fps={30} width={1920} height={1080} defaultProps={{music: 'bgm-a'}} />
    <Composition id="Paperclip-V3" component={PaperclipV3} durationInFrames={TOTAL_V3} fps={30} width={1920} height={1080} />
  </>
);
