import React from 'react';
import { Composition, staticFile } from 'remotion';
import { Turntable, turntableSchema } from './scenes/Turntable';
import { MotionSample } from './scenes/MotionSample';
import { Adaptive } from './adaptive/Adaptive';
import { DURATION as ADAPTIVE_DURATION } from './adaptive/timeline';
import { AdaptiveShort } from './adaptive/AdaptiveShort';
import { SDURATION } from './adaptive/shortTimeline';
import { Still } from 'remotion';
import { EastLynneEpisode, elTotal } from './eastlynne/EastLynneEpisode';
import { MonkeysPawEpisode, mpTotal } from './monkeyspaw/MonkeysPawEpisode';
import { DorianEpisode, dgTotal, dgKeys } from './doriangray/DorianEpisode';
import { BlueEpisode, blTotal, blKeys } from './bluelunchbox/BlueEpisode';
import { WitnessEpisode, wtTotal, wtKeys } from './witnesstable/WitnessEpisode';
import { FamilyEpisode, fsTotal, fsKeys } from './familysecret/FamilyEpisode';
import { FamilyEpisode as FamilyEpisode3, fsTotal as fs3Total, fsKeys as fs3Keys } from './familysecret3/FamilyEpisode';
import { WitnessStyleStill } from './witnesstable/StyleStills';
import { WitnessSample2D, SAMPLE_SECONDS as WT_S } from './witnesstable/Sample2D';
import { SilverLineStyleTest, styleTestSeconds } from './silverline/StyleTest';
import { SilverEpisode, slNums, slTotal } from './silverline/SilverEpisode';
import { SilverLong, longTotal } from './silverline/SilverLong';
import { FotoLong, fkTotal } from './fotokeluarga/FotoLong';
import { VPLong, vpTotal } from './videopernikahan/VPLong';
import { PSLong, psTotal } from './pesansuara/PSLong';
import { HourEpisode, hbTotal, hbKeys } from './hourborrowed/HourEpisode';
import { LostEpisode, lfTotal, lfKeys } from './lostfound/LostEpisode';
import { CarmillaEpisode, cmTotal, cmKeys } from './carmilla/CarmillaEpisode';
import { PleaseHoldEpisode, phTotal, phKeys } from './pleasehold/PleaseHoldEpisode';
import { PipLong, PIP_FRAMES } from './pip/PipLong';
import { PotThumb } from './pot/PotThumb';
import { LampThumb } from './lamp/LampThumb';
import { OrnThumb } from './ornament/OrnThumb';
import { NozLong, NOZ_FRAMES } from './nozzle/NozLong';
import { NozThumb } from './nozzle/NozThumb';
import { NozShort1, NozShort2, NozShort3, NS_DUR } from './nozzle/NozShorts';
import { LayerHeight, LH_FRAMES } from './layerheight/LayerHeight';
import { P3C, P3C_FRAMES } from './p3c/P3C';
import { Cost, COST_FRAMES } from './printcost/Cost';
import { FirstWeek, FIRSTWEEK_FRAMES } from './firstweek/FirstWeek';
import { StacksTest, STACKS_FRAMES } from './stacks/StacksTest';
import { XmasGuide, XMASGUIDE_FRAMES } from './xmasguide/XmasGuide';
import { XGCalipersShort, XGPLAShort, XGDryShort, XGS1F, XGS2F, XGS3F } from './xmasguide/XGShorts';
import { FWSitesShort, FWChecksShort, FWLayerShort, FWS1F, FWS2F, FWS3F } from './firstweek/FWShorts';
import { Reading, READING_FRAMES, ReadingThumb } from './audiobooks/Reading';
import { ShortRead, SHORT1_FRAMES, ShortStudies, SHORT2_FRAMES, ShortRoute, SHORT3_FRAMES } from './audiobooks/Shorts';
import { TrumpAccounts, TRUMP_FRAMES, TrumpThumb } from './trumpacct/TrumpAccounts';
import { TrumpEditorialSample } from './trumpacct/EditorialSample';
import { TrumpEditorial, ED_FRAMES } from './trumpacct/TrumpEditorial';
import { DriverlessLong, DL_FRAMES } from './driverless/DriverlessLong';
import { DriverlessShort1, DriverlessShort2, DriverlessShort3, DriverlessShortCover, DS1_FRAMES, DS2_FRAMES, DS3_FRAMES } from './driverless/DriverlessShorts';
import { TrumpShort1, TrumpShort2, TrumpShort3, TrumpShortCover, SHORT1_FRAMES as TS1_FRAMES, SHORT2_FRAMES as TS2_FRAMES, SHORT3_FRAMES as TS3_FRAMES } from './trumpacct/TrumpShorts';
import { TrumpEditorialSample2, SAMPLE2_FRAMES } from './trumpacct/EditorialSample2';
import { Eta, ETA_FRAMES } from './eta/Eta';
import { EtaStartShort, EtaColorsShort, EtaFormulaShort, ETS1D, ETS2D, ETS3D } from './eta/EtaShorts';
import { EtaThumb, EtaStartCover, EtaColorsCover, EtaFormulaCover } from './eta/EtaThumb';
import { PCThumb, PCPowerCover, PCBoxCover, PCPartsCover } from './printcost/PCThumb';
import { PCPowerShort, PCBoxShort, PCPartsShort, PCS1D, PCS2D, PCS3D } from './printcost/PCShorts';
import { P3CThumb } from './p3c/P3CThumb';
import { P3CLoadShort, P3CSwapShort, P3CSpaceShort, P3C1D, P3C2D, P3C3D } from './p3c/P3CShorts';
import { LHThumb } from './layerheight/LHThumb';
import { LHThickShort, LHLooksShort, LHProfileShort, LH1D, LH2D, LH3D } from './layerheight/LHShorts';
import { LampToolsShort, LampMoonsShort, LampCableShort, S1DURATION, S2DURATION, S3DURATION } from './lamp/LampShorts';
import { PotLong, POT_FRAMES } from './pot/PotLong';
import { LampLong, LAMP_FRAMES } from './lamp/LampLong';
import { OrnLong, ORN_FRAMES } from './ornament/OrnLong';
import { OrnGyroShort, OrnTreeShort, OrnSnowShort, S1DURATION as O1D, S2DURATION as O2D, S3DURATION as O3D } from './ornament/OrnShorts';
import { PotTikTok, TT_DURATION } from './pot/PotTikTok';
import { PotSaucerShort, PotCheckShort, PotLeaksShort, SADURATION, CKDURATION, LKDURATION } from './pot/PotShorts';
import { PipThumb, PipCover } from './pip/Thumbs';
import { PipShort } from './pip/PipShort';
import { PipClearShort, PipConeShort } from './pip/PipMoreShorts';
import { CTDURATION } from './pip/ctTimeline';
import { CHDURATION } from './pip/chTimeline';
import { SDURATION as PIP_SHORT } from './pip/shortTimeline';
import { Infill } from './infill/Infill';
import { Settings7, S7_DURATION } from './settings7/Settings7';
import { S7Thumb } from './settings7/S7Thumb';
import { NewLidsLong, NL_TOTAL } from './newlids/NewLidsLong';
import { LayerlingUpdatesLong, LU_TOTAL } from './lupdec/LayerlingUpdatesLong';
import { LUThumb } from './lupdec/LUThumb';
import { JPThumb } from './joinparts/JPThumb';
import { JoinPartsLong, JP_TOTAL } from './joinparts/JoinPartsLong';
import { StackBoxLong, SB_TOTAL } from './stackbox/StackBoxLong';
import { MoldDieLong, MD_TOTAL } from './molddie/MoldDieLong';
import { StencilRibLong, SR_TOTAL } from './stencilrib/StencilRibLong';
import { BoxDivLong, BD_TOTAL } from './boxdiv/BoxDivLong';
import { ShapedLong, SHAPED_TOTAL } from './shaped/ShapedLong';
import { LupJanLong, LUPJAN_TOTAL } from './lupjan/LupJanLong';
import { SplitLong, SPLIT_TOTAL } from './split/SplitLong';
import { SketchLong, SK_TOTAL } from './sketchvid/SketchLong';
import { TrayLong, TRAY_TOTAL, TrayThumb } from './traysnack/TrayLong';
import { PromptCard, SafetyCard } from './traysnack/TrayShortCards';
import { S7ShortIron, S7ShortHoles, S7ShortElephant, S7_SHORT_DUR } from './settings7/S7Shorts';
import { InfillShort } from './infill/InfillShort';
import { InfillTimesShort, InfillAlignedShort } from './infill/MoreShorts';
import { TDURATION } from './infill/timesTimeline';
import { ADURATION } from './infill/alignedTimeline';
import { InfillThumb, InfillCover } from './infill/Thumbs';
import { SDURATION as INF_SHORT } from './infill/shortTimeline';
import { DURATION as INF_DURATION } from './infill/timeline';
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
import { LayerlingShort } from './layerling/LayerlingShort';
import { LayerlingThumb, LayerlingCover, LidsLongThumb, SectionCover, FitCover } from './layerling/Thumbs';
import { LayerlingLong } from './layerling/LayerlingLong';
import { LT } from './layerling/longTimeline';
import { LayerlingShortX } from './layerling/LayerlingShortX';
import { FitWhereShort } from './layerling/FitWhereShort';
import { FW } from './layerling/fitwhereTimeline';
import { StockingShort } from './layerling/StockingShort';
import { SG } from './layerling/stockingTimeline';
import { SX } from './layerling/shortsTimeline';
import { BottleImpEpisode } from './bottleimp/BottleImpEpisode';
import { TL as BI } from './bottleimp/timelines';
import { SDURATION as LAYS } from './layerling/shortTimeline';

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
    <Still id="LHThumb" component={LHThumb} width={1920} height={1080} />
    <Composition id="PCPowerShort" component={PCPowerShort} durationInFrames={Math.round(PCS1D * 30)} fps={30} width={1080} height={1920} defaultProps={{ withAudio: true }} />
    <Composition id="PCBoxShort" component={PCBoxShort} durationInFrames={Math.round(PCS2D * 30)} fps={30} width={1080} height={1920} defaultProps={{ withAudio: true }} />
    <Composition id="PCPartsShort" component={PCPartsShort} durationInFrames={Math.round(PCS3D * 30)} fps={30} width={1080} height={1920} defaultProps={{ withAudio: true }} />
    <Still id="PCPowerCover" component={PCPowerCover} width={1080} height={1920} />
    <Still id="PCBoxCover" component={PCBoxCover} width={1080} height={1920} />
    <Still id="PCPartsCover" component={PCPartsCover} width={1080} height={1920} />
    <Still id="PCThumb" component={PCThumb} width={1920} height={1080} />
    <Still id="EtaThumb" component={EtaThumb} width={1920} height={1080} />
    <Still id="EtaStartCover" component={EtaStartCover} width={1080} height={1920} />
    <Still id="EtaColorsCover" component={EtaColorsCover} width={1080} height={1920} />
    <Still id="EtaFormulaCover" component={EtaFormulaCover} width={1080} height={1920} />
    <Still id="P3CThumb" component={P3CThumb} width={1920} height={1080} />
    <Still id="LUThumb" component={LUThumb} width={1920} height={1080} />
    <Still id="JPThumb" component={JPThumb} width={1920} height={1080} />
    <Still id="LampThumb" component={LampThumb} width={1920} height={1080} />
    <Still id="OrnThumb" component={OrnThumb} width={1920} height={1080} />
    <Still id="NozThumb" component={NozThumb} width={1920} height={1080} />
    <Still id="InfillThumb" component={InfillThumb} width={1920} height={1080} />
    <Still id="InfillCover" component={InfillCover} width={1080} height={1920} />
    <Composition id="InfillTimesShort" component={InfillTimesShort} durationInFrames={Math.round(TDURATION * 30)} fps={30} width={1080} height={1920} defaultProps={{ withAudio: true }} />
    <Composition id="InfillAlignedShort" component={InfillAlignedShort} durationInFrames={Math.round(ADURATION * 30)} fps={30} width={1080} height={1920} defaultProps={{ withAudio: true }} />
    <Composition id="InfillShort" component={InfillShort} durationInFrames={Math.round(INF_SHORT * 30)} fps={30} width={1080} height={1920} defaultProps={{ withAudio: true }} />
    <Still id="PipThumb" component={PipThumb} width={1920} height={1080} />
    <Still id="PipCover" component={PipCover} width={1080} height={1920} />
    <Composition id="PipClearShort" component={PipClearShort} durationInFrames={Math.round(CTDURATION * 30)} fps={30} width={1080} height={1920} defaultProps={{ withAudio: true }} />
    <Composition id="PipConeShort" component={PipConeShort} durationInFrames={Math.round(CHDURATION * 30)} fps={30} width={1080} height={1920} defaultProps={{ withAudio: true }} />
    <Composition id="PipShort" component={PipShort} durationInFrames={Math.round(PIP_SHORT * 30)} fps={30} width={1080} height={1920} defaultProps={{ withAudio: true }} />
    <Composition id="EastLynneEp01" component={EastLynneEpisode} durationInFrames={Math.round(elTotal(1) * 30)} fps={30} width={1080} height={1920} defaultProps={{ num: 1 as const }} />
    <Composition id="EastLynneEp02" component={EastLynneEpisode} durationInFrames={Math.round(elTotal(2) * 30)} fps={30} width={1080} height={1920} defaultProps={{ num: 2 as const }} />
    <Composition id="EastLynneEp03" component={EastLynneEpisode} durationInFrames={Math.round(elTotal(3) * 30)} fps={30} width={1080} height={1920} defaultProps={{ num: 3 as const }} />
    <Composition id="EastLynneEp04" component={EastLynneEpisode} durationInFrames={Math.round(elTotal(4) * 30)} fps={30} width={1080} height={1920} defaultProps={{ num: 4 as const }} />
    <Composition id="EastLynneEp05" component={EastLynneEpisode} durationInFrames={Math.round(elTotal(5) * 30)} fps={30} width={1080} height={1920} defaultProps={{ num: 5 as const }} />
    <Composition id="EastLynneEp06" component={EastLynneEpisode} durationInFrames={Math.round(elTotal(6) * 30)} fps={30} width={1080} height={1920} defaultProps={{ num: 6 as const }} />
    <Composition id="EastLynneEp07" component={EastLynneEpisode} durationInFrames={Math.round(elTotal(7) * 30)} fps={30} width={1080} height={1920} defaultProps={{ num: 7 as const }} />
    <Composition id="EastLynneEp08" component={EastLynneEpisode} durationInFrames={Math.round(elTotal(8) * 30)} fps={30} width={1080} height={1920} defaultProps={{ num: 8 as const }} />
    <Composition id="EastLynneEp09" component={EastLynneEpisode} durationInFrames={Math.round(elTotal(9) * 30)} fps={30} width={1080} height={1920} defaultProps={{ num: 9 as const }} />
    <Composition id="EastLynneEp10" component={EastLynneEpisode} durationInFrames={Math.round(elTotal(10) * 30)} fps={30} width={1080} height={1920} defaultProps={{ num: 10 as const }} />
    {([1, 2, 3, 4, 5] as const).map((n) => (
      <Composition key={n} id={`MonkeysPawEp0${n}`} component={MonkeysPawEpisode} durationInFrames={Math.round((mpTotal(n) ?? 10) * 30)} fps={30} width={1080} height={1920} defaultProps={{ num: n }} />
    ))}
    {dgKeys().map((k) => {
      const [ver, n] = k.split('-');
      return <Composition key={k} id={`Dorian${ver === 'claude' ? 'Claude' : ver === 'id' ? 'Id' : 'Gemini'}Ep${n.padStart(2, '0')}`} component={DorianEpisode} durationInFrames={Math.round((dgTotal(k) ?? 10) * 30)} fps={30} width={1080} height={1920} defaultProps={{ ver: ver as 'claude' | 'gemini' | 'id', num: Number(n) }} />;
    })}
    {fsKeys().map((k) => <Composition key={`fs${k}`} id={`FamilySecretEp${k.padStart(2, '0')}`} component={FamilyEpisode} durationInFrames={Math.round((fsTotal(k) ?? 10) * 30)} fps={30} width={1080} height={1920} defaultProps={{ num: Number(k) }} />)}
    {fsKeys('id').map((k) => <Composition key={`fsid${k}`} id={`FamilySecretIdEp${k.padStart(2, '0')}`} component={FamilyEpisode} durationInFrames={Math.round((fsTotal(`id-${k}`) ?? 10) * 30)} fps={30} width={1080} height={1920} defaultProps={{ num: Number(k), lang: 'id' as const }} />)}
    {fs3Keys().map((k) => <Composition key={`fs3${k}`} id={`FamilySecret3Ep${k.padStart(2, '0')}`} component={FamilyEpisode3} durationInFrames={Math.round((fs3Total(k) ?? 10) * 30)} fps={30} width={1080} height={1920} defaultProps={{ num: Number(k) }} />)}
    {fs3Keys('id').map((k) => <Composition key={`fs3id${k}`} id={`FamilySecret3IdEp${k.padStart(2, '0')}`} component={FamilyEpisode3} durationInFrames={Math.round((fs3Total(`id-${k}`) ?? 10) * 30)} fps={30} width={1080} height={1920} defaultProps={{ num: Number(k), lang: 'id' as const }} />)}
    {wtKeys().map((k) => <Composition key={`wt${k}`} id={`WitnessTableEp${k.padStart(2, '0')}`} component={WitnessEpisode} durationInFrames={Math.round((wtTotal(k) ?? 10) * 30)} fps={30} width={1080} height={1920} defaultProps={{ num: Number(k) }} />)}
    {wtKeys('id').map((k) => <Composition key={`wtid${k}`} id={`WitnessTableIdEp${k.padStart(2, '0')}`} component={WitnessEpisode} durationInFrames={Math.round((wtTotal(`id-${k}`) ?? 10) * 30)} fps={30} width={1080} height={1920} defaultProps={{ num: Number(k), lang: 'id' as const }} />)}
    <Composition id="WitnessStillNoir" component={WitnessStyleStill} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ style: 'noir' as const }} />
    <Composition id="WitnessStillPainterly" component={WitnessStyleStill} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ style: 'painterly' as const }} />
    {slNums().flatMap((n) => (['id', 'en'] as const).map((l) => <Composition key={`sl${n}${l}`} id={`SilverLineEp${String(n).padStart(2, '0')}${l.toUpperCase()}`} component={SilverEpisode} durationInFrames={Math.round(slTotal(n, l) * 30)} fps={30} width={1080} height={1920} defaultProps={{ num: n, lang: l }} />))}
    {(['id', 'en'] as const).map((l) => <Composition key={`slLong${l}`} id={`SilverLineLong${l.toUpperCase()}`} component={SilverLong} durationInFrames={Math.round(longTotal(l) * 30)} fps={30} width={1920} height={1080} defaultProps={{ lang: l }} />)}
    {(['id', 'en'] as const).map((l) => <Composition key={`fk${l}`} id={`FotoKeluargaLong${l.toUpperCase()}`} component={FotoLong} durationInFrames={Math.round(fkTotal(l) * 30)} fps={30} width={1920} height={1080} defaultProps={{ lang: l }} />)}
    {(['id', 'en'] as const).map((l) => <Composition key={`vp${l}`} id={`VideoPernikahanLong${l.toUpperCase()}`} component={VPLong} durationInFrames={Math.round(vpTotal(l) * 30)} fps={30} width={1920} height={1080} defaultProps={{ lang: l }} />)}
    {(['id', 'en'] as const).map((l) => <Composition key={`ps${l}`} id={`PesanSuaraLong${l.toUpperCase()}`} component={PSLong} durationInFrames={Math.round(psTotal(l) * 30)} fps={30} width={1920} height={1080} defaultProps={{ lang: l }} />)}
    <Composition id="SilverLineTestID" component={SilverLineStyleTest} durationInFrames={Math.round(styleTestSeconds('id') * 30)} fps={30} width={1080} height={1920} defaultProps={{ lang: 'id' as const }} />
    <Composition id="SilverLineTestEN" component={SilverLineStyleTest} durationInFrames={Math.round(styleTestSeconds('en') * 30)} fps={30} width={1080} height={1920} defaultProps={{ lang: 'en' as const }} />
    <Composition id="WitnessSample2D" component={WitnessSample2D} durationInFrames={Math.round(WT_S * 30)} fps={30} width={1080} height={1920} />
    {blKeys().filter((k) => !k.includes('-')).map((k) => <Composition key={`bl${k}`} id={`BlueLunchboxEp${k.padStart(2, '0')}`} component={BlueEpisode} durationInFrames={Math.round((blTotal(k) ?? 10) * 30)} fps={30} width={1080} height={1920} defaultProps={{ num: Number(k) }} />)}
    {blKeys().filter((k) => k.startsWith('id-')).map((k) => <Composition key={`bl${k}`} id={`BlueLunchboxIdEp${k.slice(3).padStart(2, '0')}`} component={BlueEpisode} durationInFrames={Math.round((blTotal(k) ?? 10) * 30)} fps={30} width={1080} height={1920} defaultProps={{ num: Number(k.slice(3)), ver: 'id' as const }} />)}
    {hbKeys().filter((k) => !k.includes('-')).map((k) => <Composition key={`hb${k}`} id={`HourIBorrowedEp${k.padStart(2, '0')}`} component={HourEpisode} durationInFrames={Math.round((hbTotal(k) ?? 10) * 30)} fps={30} width={1080} height={1920} defaultProps={{ num: Number(k) }} />)}
      {lfKeys().filter((k) => !k.includes('-')).map((k) => <Composition key={`lf${k}`} id={`LostFoundEp${k.padStart(2, '0')}`} component={LostEpisode} durationInFrames={Math.round((lfTotal(k) ?? 10) * 30)} fps={30} width={1080} height={1920} defaultProps={{ num: Number(k) }} />)}
      {hbKeys().filter((k) => k.startsWith('id-')).map((k) => <Composition key={`hb${k}`} id={`HourIBorrowedIdEp${k.slice(3).padStart(2, '0')}`} component={HourEpisode} durationInFrames={Math.round((hbTotal(k) ?? 10) * 30)} fps={30} width={1080} height={1920} defaultProps={{ num: Number(k.slice(3)), ver: 'id' as const }} />)}
      {lfKeys().filter((k) => k.startsWith('id-')).map((k) => <Composition key={`lf${k}`} id={`LostFoundIdEp${k.slice(3).padStart(2, '0')}`} component={LostEpisode} durationInFrames={Math.round((lfTotal(k) ?? 10) * 30)} fps={30} width={1080} height={1920} defaultProps={{ num: Number(k.slice(3)), ver: 'id' as const }} />)}
      {cmKeys().filter((k) => !k.includes('-')).map((k) => <Composition key={`cm${k}`} id={`CarmillaEp${k.padStart(2, '0')}`} component={CarmillaEpisode} durationInFrames={Math.round((cmTotal(k) ?? 10) * 30)} fps={30} width={1080} height={1920} defaultProps={{ num: Number(k) }} />)}
      {cmKeys().filter((k) => k.startsWith('id-')).map((k) => <Composition key={`cm${k}`} id={`CarmillaIdEp${k.slice(3).padStart(2, '0')}`} component={CarmillaEpisode} durationInFrames={Math.round((cmTotal(k) ?? 10) * 30)} fps={30} width={1080} height={1920} defaultProps={{ num: Number(k.slice(3)), ver: 'id' as const }} />)}
      {phKeys().filter((k) => !k.includes('-')).map((k) => <Composition key={`ph${k}`} id={`PleaseHoldEp${k.padStart(2, '0')}`} component={PleaseHoldEpisode} durationInFrames={Math.round((phTotal(k) ?? 10) * 30)} fps={30} width={1080} height={1920} defaultProps={{ num: Number(k) }} />)}
      {phKeys().filter((k) => k.startsWith('id-')).map((k) => <Composition key={`ph${k}`} id={`PleaseHoldIdEp${k.slice(3).padStart(2, '0')}`} component={PleaseHoldEpisode} durationInFrames={Math.round((phTotal(k) ?? 10) * 30)} fps={30} width={1080} height={1920} defaultProps={{ num: Number(k.slice(3)), ver: 'id' as const }} />)}
    <Composition id="Eta" component={Eta} durationInFrames={ETA_FRAMES} fps={30} width={1920} height={1080} defaultProps={{ withAudio: true }} />
    <Composition id="EtaStartShort" component={EtaStartShort} durationInFrames={Math.round(ETS1D * 30)} fps={30} width={1080} height={1920} defaultProps={{ withAudio: true }} />
    <Composition id="EtaColorsShort" component={EtaColorsShort} durationInFrames={Math.round(ETS2D * 30)} fps={30} width={1080} height={1920} defaultProps={{ withAudio: true }} />
    <Composition id="EtaFormulaShort" component={EtaFormulaShort} durationInFrames={Math.round(ETS3D * 30)} fps={30} width={1080} height={1920} defaultProps={{ withAudio: true }} />
    <Composition id="AudiobooksShort1" component={ShortRead} durationInFrames={SHORT1_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ withAudio: true }} />
    <Composition id="AudiobooksShort2" component={ShortStudies} durationInFrames={SHORT2_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ withAudio: true }} />
    <Composition id="AudiobooksShort3" component={ShortRoute} durationInFrames={SHORT3_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ withAudio: true }} />
    <Composition id="AudiobooksThumb" component={ReadingThumb} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="TrumpEditorialSample" component={TrumpEditorialSample} durationInFrames={420} fps={30} width={1920} height={1080} />
      <Composition id="TrumpEditorialSample2" component={TrumpEditorialSample2} durationInFrames={SAMPLE2_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="TrumpShort1" component={TrumpShort1} durationInFrames={TS1_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="TrumpShort2" component={TrumpShort2} durationInFrames={TS2_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="TrumpShort3" component={TrumpShort3} durationInFrames={TS3_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="TrumpShortCover" component={TrumpShortCover} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ n: 1 }} />
      <Composition id="TrumpEditorial" component={TrumpEditorial} durationInFrames={ED_FRAMES} fps={30} width={1920} height={1080} defaultProps={{ withAudio: true }} />
      <Composition id="DriverlessShort1" component={DriverlessShort1} durationInFrames={DS1_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="DriverlessShort2" component={DriverlessShort2} durationInFrames={DS2_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="DriverlessShort3" component={DriverlessShort3} durationInFrames={DS3_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="DriverlessShortCover" component={DriverlessShortCover} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ n: 1 }} />
      <Composition id="DriverlessLong" component={DriverlessLong} durationInFrames={DL_FRAMES} fps={30} width={1920} height={1080} defaultProps={{ withAudio: true }} />
      <Composition id="TrumpAccounts" component={TrumpAccounts} durationInFrames={TRUMP_FRAMES} fps={30} width={1920} height={1080} defaultProps={{ withAudio: true }} />
    <Composition id="TrumpAccountsThumb" component={TrumpThumb} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="AudiobooksReading" component={Reading} durationInFrames={READING_FRAMES} fps={30} width={1920} height={1080} defaultProps={{ withAudio: true }} />
    <Composition id="XGCalipersShort" component={XGCalipersShort} durationInFrames={XGS1F} fps={30} width={1080} height={1920} defaultProps={{ withAudio: true }} />
    <Composition id="XGPLAShort" component={XGPLAShort} durationInFrames={XGS2F} fps={30} width={1080} height={1920} defaultProps={{ withAudio: true }} />
    <Composition id="XGDryShort" component={XGDryShort} durationInFrames={XGS3F} fps={30} width={1080} height={1920} defaultProps={{ withAudio: true }} />
    <Composition id="XmasGuide" component={XmasGuide} durationInFrames={XMASGUIDE_FRAMES} fps={30} width={1920} height={1080} defaultProps={{ withAudio: true, withStacks: true }} />
    <Composition id="StacksTest" component={StacksTest} durationInFrames={STACKS_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="FirstWeek" component={FirstWeek} durationInFrames={FIRSTWEEK_FRAMES} fps={30} width={1920} height={1080} defaultProps={{ withAudio: true }} />
    <Composition id="FWSitesShort" component={FWSitesShort} durationInFrames={FWS1F} fps={30} width={1080} height={1920} defaultProps={{ withAudio: true }} />
    <Composition id="FWChecksShort" component={FWChecksShort} durationInFrames={FWS2F} fps={30} width={1080} height={1920} defaultProps={{ withAudio: true }} />
    <Composition id="FWLayerShort" component={FWLayerShort} durationInFrames={FWS3F} fps={30} width={1080} height={1920} defaultProps={{ withAudio: true }} />
    <Composition id="PrintCost" component={Cost} durationInFrames={COST_FRAMES} fps={30} width={1920} height={1080} defaultProps={{ withAudio: true }} />
    <Composition id="P3C" component={P3C} durationInFrames={P3C_FRAMES} fps={30} width={1920} height={1080} defaultProps={{ withAudio: true }} />
    <Composition id="LayerHeight" component={LayerHeight} durationInFrames={LH_FRAMES} fps={30} width={1920} height={1080} defaultProps={{ withAudio: true }} />
    <Composition id="P3CLoadShort" component={P3CLoadShort} durationInFrames={Math.round(P3C1D * 30)} fps={30} width={1080} height={1920} defaultProps={{ withAudio: true }} />
    <Composition id="P3CSwapShort" component={P3CSwapShort} durationInFrames={Math.round(P3C2D * 30)} fps={30} width={1080} height={1920} defaultProps={{ withAudio: true }} />
    <Composition id="P3CSpaceShort" component={P3CSpaceShort} durationInFrames={Math.round(P3C3D * 30)} fps={30} width={1080} height={1920} defaultProps={{ withAudio: true }} />
    <Composition id="LHThickShort" component={LHThickShort} durationInFrames={Math.round(LH1D * 30)} fps={30} width={1080} height={1920} defaultProps={{ withAudio: true }} />
    <Composition id="LHLooksShort" component={LHLooksShort} durationInFrames={Math.round(LH2D * 30)} fps={30} width={1080} height={1920} defaultProps={{ withAudio: true }} />
    <Composition id="LHProfileShort" component={LHProfileShort} durationInFrames={Math.round(LH3D * 30)} fps={30} width={1080} height={1920} defaultProps={{ withAudio: true }} />
    <Composition id="LampToolsShort" component={LampToolsShort} durationInFrames={Math.round(S1DURATION * 30)} fps={30} width={1080} height={1920} defaultProps={{ withAudio: true }} />
    <Composition id="LampMoonsShort" component={LampMoonsShort} durationInFrames={Math.round(S2DURATION * 30)} fps={30} width={1080} height={1920} defaultProps={{ withAudio: true }} />
    <Composition id="LampCableShort" component={LampCableShort} durationInFrames={Math.round(S3DURATION * 30)} fps={30} width={1080} height={1920} defaultProps={{ withAudio: true }} />
    <Composition id="PotSaucerShort" component={PotSaucerShort} durationInFrames={Math.round(SADURATION * 30)} fps={30} width={1080} height={1920} defaultProps={{ withAudio: true }} />
    <Composition id="PotCheckShort" component={PotCheckShort} durationInFrames={Math.round(CKDURATION * 30)} fps={30} width={1080} height={1920} defaultProps={{ withAudio: true }} />
    <Composition id="PotLeaksShort" component={PotLeaksShort} durationInFrames={Math.round(LKDURATION * 30)} fps={30} width={1080} height={1920} defaultProps={{ withAudio: true }} />
    <Composition id="PotTikTok" component={PotTikTok} durationInFrames={Math.round(TT_DURATION * 30)} fps={30} width={1080} height={1920} />
    <Still id="PotThumb" component={PotThumb} width={1920} height={1080} />
      <Composition id="LampLong" component={LampLong} durationInFrames={LAMP_FRAMES} fps={30} width={1920} height={1080} defaultProps={{ withAudio: true }} />
      <Composition id="NozLong" component={NozLong} durationInFrames={NOZ_FRAMES} fps={30} width={1920} height={1080} defaultProps={{ withAudio: true }} />
      <Composition id="NozShort1" component={NozShort1} durationInFrames={Math.round(NS_DUR.s1 * 30)} fps={30} width={1080} height={1920} defaultProps={{ withAudio: true }} />
      <Composition id="NozShort2" component={NozShort2} durationInFrames={Math.round(NS_DUR.s2 * 30)} fps={30} width={1080} height={1920} defaultProps={{ withAudio: true }} />
      <Composition id="NozShort3" component={NozShort3} durationInFrames={Math.round(NS_DUR.s3 * 30)} fps={30} width={1080} height={1920} defaultProps={{ withAudio: true }} />
      <Composition id="OrnLong" component={OrnLong} durationInFrames={ORN_FRAMES} fps={30} width={1920} height={1080} defaultProps={{ withAudio: true }} />
      <Composition id="OrnGyroShort" component={OrnGyroShort} durationInFrames={Math.round(O1D * 30)} fps={30} width={1080} height={1920} defaultProps={{ withAudio: true }} />
      <Composition id="OrnTreeShort" component={OrnTreeShort} durationInFrames={Math.round(O2D * 30)} fps={30} width={1080} height={1920} defaultProps={{ withAudio: true }} />
      <Composition id="OrnSnowShort" component={OrnSnowShort} durationInFrames={Math.round(O3D * 30)} fps={30} width={1080} height={1920} defaultProps={{ withAudio: true }} />
      <Composition id="PotLong" component={PotLong} durationInFrames={POT_FRAMES} fps={30} width={1920} height={1080} defaultProps={{ withAudio: true }} />
    <Composition id="PipLong" component={PipLong} durationInFrames={PIP_FRAMES} fps={30} width={1920} height={1080} defaultProps={{ withAudio: true }} />
    <Composition id="InfillLong" component={Infill} durationInFrames={Math.round(INF_DURATION * 30)} fps={30} width={1920} height={1080} defaultProps={{ withAudio: true }} />
    <Composition id="FilamentLong" component={Filament} durationInFrames={Math.round(FIL_DURATION * 30)} fps={30} width={1920} height={1080} defaultProps={{ withAudio: true }} />
    <Still id="VeteransCover" component={VeteransCover} width={1080} height={1920} />
    <Still id="VeteransThumb" component={VeteransThumb} width={1920} height={1080} />
    <Composition id="VeteransLong" component={Veterans} durationInFrames={Math.round(VET_DURATION * 30)} fps={30} width={1920} height={1080} defaultProps={{ withAudio: true }} />
    <Composition id="BottleImpEp01" component={BottleImpEpisode} durationInFrames={Math.round(BI[1].total * 30)} fps={30} width={1080} height={1920} defaultProps={{ num: 1 as const }} />
    <Composition id="BottleImpEp02" component={BottleImpEpisode} durationInFrames={Math.round(BI[2].total * 30)} fps={30} width={1080} height={1920} defaultProps={{ num: 2 as const }} />
    <Composition id="BottleImpEp03" component={BottleImpEpisode} durationInFrames={Math.round(BI[3].total * 30)} fps={30} width={1080} height={1920} defaultProps={{ num: 3 as const }} />
    <Composition id="BottleImpEp01ID" component={BottleImpEpisode} durationInFrames={Math.round(BI.id1.total * 30)} fps={30} width={1080} height={1920} defaultProps={{ num: 1 as const, dub: 'id1' }} />
    {([2, 3, 4, 5, 6, 7, 8, 9, 10] as const).filter((n) => (BI as any)[`id${n}`]).map((n) => <Composition key={`id${n}`} id={`BottleImpEp${String(n).padStart(2, '0')}ID`} component={BottleImpEpisode} durationInFrames={Math.round((BI as any)[`id${n}`].total * 30)} fps={30} width={1080} height={1920} defaultProps={{ num: n, dub: `id${n}` }} />)}
    {([4, 5, 6, 7, 8, 9, 10] as const).map((n) => <Composition key={n} id={`BottleImpEp${String(n).padStart(2, '0')}`} component={BottleImpEpisode} durationInFrames={Math.round(BI[n].total * 30)} fps={30} width={1080} height={1920} defaultProps={{ num: n }} />)}
    <Composition id="LayerlingLong" component={LayerlingLong} durationInFrames={Math.round(LT.total * 30)} fps={30} width={1920} height={1080} />
    <Composition id="LayerlingSectionShort" component={LayerlingShortX} durationInFrames={Math.round(SX.s2.duration * 30)} fps={30} width={1080} height={1920} defaultProps={{ which: 's2' as const, withAudio: true }} />
    <Composition id="LayerlingFitShort" component={LayerlingShortX} durationInFrames={Math.round(SX.s3.duration * 30)} fps={30} width={1080} height={1920} defaultProps={{ which: 's3' as const, withAudio: true }} />
    <Still id="LidsLongThumb" component={LidsLongThumb} width={1920} height={1080} />
    <Still id="SectionCover" component={SectionCover} width={1080} height={1920} />
    <Still id="FitCover" component={FitCover} width={1080} height={1920} />
    <Composition id="FitWhereShort" component={FitWhereShort} durationInFrames={Math.round(FW.duration * 30)} fps={30} width={1080} height={1920} defaultProps={{ withAudio: true }} />
    <Composition id="StockingShort" component={StockingShort} durationInFrames={Math.round(SG.duration * 30)} fps={30} width={1080} height={1920} defaultProps={{ withAudio: true }} />
    <Still id="LayerlingThumb" component={LayerlingThumb} width={1920} height={1080} />
    <Still id="LayerlingCover" component={LayerlingCover} width={1080} height={1920} />
    <Composition id="LayerlingShort" component={LayerlingShort} durationInFrames={Math.round(LAYS * 30)} fps={30} width={1080} height={1920} defaultProps={{ withAudio: true }} />
    <Still id="S7Thumb" component={S7Thumb} width={1920} height={1080} />
    <Composition id="LayerlingUpdatesLong" component={LayerlingUpdatesLong} durationInFrames={Math.round(LU_TOTAL * 30)} fps={30} width={1920} height={1080} defaultProps={{ withAudio: false }} />
    <Composition id="JoinPartsLong" component={JoinPartsLong} durationInFrames={Math.round(JP_TOTAL * 30)} fps={30} width={1920} height={1080} defaultProps={{ withAudio: false }} />
    <Composition id="MoldDieLong" component={MoldDieLong} durationInFrames={Math.round(MD_TOTAL * 30)} fps={30} width={1920} height={1080} />
    <Composition id="StencilRibLong" component={StencilRibLong} durationInFrames={Math.round(SR_TOTAL * 30)} fps={30} width={1920} height={1080} />
    <Composition id="BoxDivLong" component={BoxDivLong} durationInFrames={Math.round(BD_TOTAL * 30)} fps={30} width={1920} height={1080} />
      <Composition id="LupJanLong" component={LupJanLong} durationInFrames={Math.round(LUPJAN_TOTAL * 30)} fps={30} width={1920} height={1080} />
      <Composition id="ShapedLong" component={ShapedLong} durationInFrames={Math.round(SHAPED_TOTAL * 30)} fps={30} width={1920} height={1080} />
      <Composition id="SplitLong" component={SplitLong} durationInFrames={Math.round(SPLIT_TOTAL * 30)} fps={30} width={1920} height={1080} />
    <Composition id="StackBoxLong" component={StackBoxLong} durationInFrames={Math.round(SB_TOTAL * 30)} fps={30} width={1920} height={1080} defaultProps={{ withAudio: false }} />
    <Composition id="NewLidsLong" component={NewLidsLong} durationInFrames={Math.round(NL_TOTAL * 30)} fps={30} width={1920} height={1080} defaultProps={{ withAudio: false }} />
    <Composition id="TrayPromptCard" component={PromptCard} durationInFrames={18 * 30} fps={30} width={1080} height={1920} />
    <Composition id="TraySafetyCard" component={SafetyCard} durationInFrames={60 * 30} fps={30} width={1080} height={1920} />
    <Still id="TrayThumb" component={TrayThumb} width={1920} height={1080} />
    <Composition id="TrayLong" component={TrayLong} durationInFrames={Math.round(TRAY_TOTAL * 30)} fps={30} width={1920} height={1080} defaultProps={{ withAudio: false }} />
    <Composition id="SketchLong" component={SketchLong} durationInFrames={Math.round(SK_TOTAL * 30)} fps={30} width={1920} height={1080} defaultProps={{ withAudio: false }} />
    <Composition id="S7ShortIron" component={S7ShortIron} durationInFrames={Math.round(S7_SHORT_DUR.ironing * 30)} fps={30} width={1080} height={1920} defaultProps={{ withAudio: true }} />
    <Composition id="S7ShortHoles" component={S7ShortHoles} durationInFrames={Math.round(S7_SHORT_DUR.holes * 30)} fps={30} width={1080} height={1920} defaultProps={{ withAudio: true }} />
    <Composition id="S7ShortElephant" component={S7ShortElephant} durationInFrames={Math.round(S7_SHORT_DUR.elephant * 30)} fps={30} width={1080} height={1920} defaultProps={{ withAudio: true }} />
    <Composition id="Settings7Long" component={Settings7} durationInFrames={Math.round(S7_DURATION * 30)} fps={30} width={1920} height={1080} defaultProps={{ withAudio: true }} />
  </>
);
export { staticFile };
