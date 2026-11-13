import React from 'react';
import { Composition, staticFile } from 'remotion';
import { Turntable, turntableSchema } from './scenes/Turntable';
import { MotionSample } from './scenes/MotionSample';
import { Adaptive } from './adaptive/Adaptive';
import { DURATION as ADAPTIVE_DURATION } from './adaptive/timeline';
import { AdaptiveShort } from './adaptive/AdaptiveShort';
import { SDURATION } from './adaptive/shortTimeline';
import { Still } from 'remotion';
import { AdaptiveThumb, AdaptiveCover } from './adaptive/Thumbs';
import { BlueskyBanner } from './adaptive/Banner';
import { Veterans } from './veterans/Veterans';
import { VeteransThumb, VeteransCover } from './veterans/Thumbs';
import { VeteransShort } from './veterans/VeteransShort';
import { Filament } from './filament/Filament';
import { FilamentThumb, FilamentCover, FreezerCover, PrinterCover } from './filament/Thumbs';
import { FilamentShort } from './filament/FilamentShort';
import { FreezerShort, PrinterShort } from './filament/MoreShorts';
import { SDURATION as FZS } from './filament/freezerTimeline';
import { SDURATION as PRS } from './filament/printerTimeline';
import { SDURATION as FSHORT } from './filament/shortTimeline';
import { DURATION as FIL_DURATION } from './filament/timeline';
import { SDURATION as VSHORT } from './veterans/shortTimeline';
import { DURATION as VET_DURATION } from './veterans/timeline';

// Every video the team can render is listed here. Add a <Composition> per new video.
// Render: npx remotion render <id> out/<name>.mp4   (props: --props='{"stl":"models/x.stl"}')
export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="Turntable"
      component={Turntable}
      durationInFrames={180}
      fps={30}
      width={1080}
      height={1080}
      schema={turntableSchema}
      defaultProps={{
        stl: '',                // path inside public/, e.g. "models/cat.stl"; empty = demo knot
        title: 'OwensDev 3D',
        subtitle: 'Printed in PLA',
        color: '#e07a3f',
        background: '#1d1f24',
        turns: 1,
      }}
    />
    <Composition id="MotionSample" component={MotionSample} durationInFrames={13 * 30} fps={30} width={1920} height={1080} />
    <Composition id="AdaptiveLong" component={Adaptive} durationInFrames={Math.round(ADAPTIVE_DURATION * 30)} fps={30} width={1920} height={1080} defaultProps={{ withAudio: true }} />
    <Still id="AdaptiveThumb" component={AdaptiveThumb} width={1920} height={1080} />
    <Still id="AdaptiveCover" component={AdaptiveCover} width={1080} height={1920} />
    <Still id="BlueskyBanner" component={BlueskyBanner} width={3000} height={1000} />
    <Composition id="AdaptiveShort" component={AdaptiveShort} durationInFrames={Math.round(SDURATION * 30)} fps={30} width={1080} height={1920} defaultProps={{ withAudio: true }} />
    <Composition id="VeteransShort" component={VeteransShort} durationInFrames={Math.round(VSHORT * 30)} fps={30} width={1080} height={1920} defaultProps={{ withAudio: true }} />
    <Still id="FreezerCover" component={FreezerCover} width={1080} height={1920} />
    <Still id="PrinterCover" component={PrinterCover} width={1080} height={1920} />
    <Still id="FilamentThumb" component={FilamentThumb} width={1920} height={1080} />
    <Still id="FilamentCover" component={FilamentCover} width={1080} height={1920} />
    <Composition id="FreezerShort" component={FreezerShort} durationInFrames={Math.round(FZS * 30)} fps={30} width={1080} height={1920} defaultProps={{ withAudio: true }} />
    <Composition id="PrinterShort" component={PrinterShort} durationInFrames={Math.round(PRS * 30)} fps={30} width={1080} height={1920} defaultProps={{ withAudio: true }} />
    <Composition id="FilamentShort" component={FilamentShort} durationInFrames={Math.round(FSHORT * 30)} fps={30} width={1080} height={1920} defaultProps={{ withAudio: true }} />
    <Composition id="FilamentLong" component={Filament} durationInFrames={Math.round(FIL_DURATION * 30)} fps={30} width={1920} height={1080} defaultProps={{ withAudio: true }} />
    <Still id="VeteransCover" component={VeteransCover} width={1080} height={1920} />
    <Still id="VeteransThumb" component={VeteransThumb} width={1920} height={1080} />
    <Composition id="VeteransLong" component={Veterans} durationInFrames={Math.round(VET_DURATION * 30)} fps={30} width={1920} height={1080} defaultProps={{ withAudio: true }} />
  </>
);
export { staticFile };
