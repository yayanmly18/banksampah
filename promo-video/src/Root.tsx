import React from 'react';
import { Composition } from 'remotion';
import { EcoKarawangPromo, TOTAL_FRAMES } from './Promo';

export const RemotionRoot: React.FC = () => <Composition id="EcoKarawangPromo" component={EcoKarawangPromo} durationInFrames={TOTAL_FRAMES} fps={30} width={1920} height={1080} defaultProps={{ bgm: true }} />;
