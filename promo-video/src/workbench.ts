import { EcoKarawangPromo, Intro, TitleCard, DashboardShot, DepositShot, IntelligenceShot, Outro, SHOTS, SFX_CUES, TOTAL_FRAMES } from './Promo';

export const WORKBENCH = {
  name: 'Eco Karawang · Bank Sampah',
  fps: 30,
  width: 1920,
  height: 1080,
  total: TOTAL_FRAMES,
  background: '#0d1d19',
  revision: '1.0.0',
  shots: [
    { id: 'intro', label: 'Pembuka · halaman utama', from: SHOTS.intro.from, duration: SHOTS.intro.duration, component: Intro, props: {}, cardId: 'spotlight-hero-card', cardName: 'Spotlight hero' },
    { id: 'title', label: 'Dari setoran, lahir dampak nyata', from: SHOTS.title.from, duration: SHOTS.title.duration, component: TitleCard, props: {}, cardId: 'paper-title-card', cardName: 'Paper title card' },
    { id: 'dashboard', label: 'Portal nasabah', from: SHOTS.dashboard.from, duration: SHOTS.dashboard.duration, component: DashboardShot, props: {}, cardId: 'pagecam', cardName: 'Page camera' },
    { id: 'deposit', label: 'Setor sampah · ECO ATM', from: SHOTS.deposit.from, duration: SHOTS.deposit.duration, component: DepositShot, props: {}, cardId: 'pagecam', cardName: 'Page camera' },
    { id: 'intel', label: 'Data lingkungan', from: SHOTS.intel.from, duration: SHOTS.intel.duration, component: IntelligenceShot, props: {}, cardId: 'pagecam', cardName: 'Page camera' },
    { id: 'outro', label: 'Penutup · Eco Karawang', from: SHOTS.outro.from, duration: SHOTS.outro.duration, component: Outro, props: {}, cardId: 'outro-group-photo-launch', cardName: 'Outro group photo launch' },
  ],
  sfx: SFX_CUES.map((cue) => ({ from: cue.from, duration: cue.duration, src: `audio/${cue.src}`, volume: cue.volume, label: cue.id })),
  bgm: [{ from: 0, duration: TOTAL_FRAMES, src: 'audio/house-vibez.mp3', volume: 0.24, label: 'House Vibez · Mixkit' }],
  original: EcoKarawangPromo,
};
