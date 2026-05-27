import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { inkPalette } from '../themeInk/inkPalette';
import { lineKeys } from '../storageLine/lineKeys';
import { lineStore } from '../storageLine/lineStore';
import { SectionHeader } from '../commonGlass/SectionHeader';
import { PromptIntro } from './PromptIntro';
import { PromptCategory } from './PromptCategory';
import { PromptDifficulty, SpeedKey, SizeKey } from './PromptDifficulty';
import { PromptStage } from './PromptStage';
import { PromptResult } from './PromptResult';
import { useRouteHub } from '../spokenShell/RouteHub';
import { PromptCategory as Cat, PromptEntry } from '../dataPort/promptFeed';

type Phase = 'intro' | 'category' | 'difficulty' | 'stage' | 'result';

type RunInfo = {
  entry: PromptEntry;
  speed: SpeedKey;
  size: SizeKey;
  totalSeconds: number;
  words: number;
};

export const PromptReader: React.FC = () => {
  const insets = useSafeAreaInsets();
  const route = useRouteHub();
  const [phase, setPhase] = useState<Phase>('intro');
  const [cat, setCat] = useState<Cat | null>(null);
  const [run, setRun] = useState<RunInfo | null>(null);
  const [introSeen, setIntroSeen] = useState<boolean>(false);

  useEffect(() => {
    (async () => {
      const seen = await lineStore.readFlag(lineKeys.promptIntroSeen);
      setIntroSeen(seen);
      if (seen) setPhase('category');
    })();
  }, []);

  useEffect(() => {
    const hide = phase === 'stage' || phase === 'result';
    route.setNavHidden(hide);
    return () => route.setNavHidden(false);
  }, [phase]); // eslint-disable-line

  const goCat = async () => {
    setPhase('category');
    if (!introSeen) {
      setIntroSeen(true);
      await lineStore.writeFlag(lineKeys.promptIntroSeen, true);
    }
  };

  const onCompleteRun = (info: { totalSeconds: number; words: number }) => {
    if (!run) return;
    const finished: RunInfo = { ...run, totalSeconds: info.totalSeconds, words: info.words };
    setRun(finished);
    setPhase('result');
    // log session
    (async () => {
      const hist = await lineStore.readJson<any[]>(lineKeys.promptHistory, []);
      const next = [
        {
          id: `${Date.now()}`,
          entryId: finished.entry.id,
          title: finished.entry.title,
          totalSeconds: finished.totalSeconds,
          words: finished.words,
          at: Date.now(),
        },
        ...hist,
      ].slice(0, 50);
      await lineStore.writeJson(lineKeys.promptHistory, next);
      await lineStore.writeJson(lineKeys.promptPrefs, {
        speed: finished.speed,
        size: finished.size,
      });
    })();
  };

  if (phase === 'intro') {
    return (
      <View style={[styles.root, { paddingTop: insets.top + 4 }]}>
        <SectionHeader eyebrow="TELEPROMPTER" title="Teleprompter" subtitle="Train diction, pace, and confidence" />
        <PromptIntro onStart={goCat} />
      </View>
    );
  }

  if (phase === 'category') {
    return (
      <PromptCategory
        onBack={() => setPhase('intro')}
        onSelect={(c) => {
          setCat(c);
          setPhase('difficulty');
        }}
      />
    );
  }

  if (phase === 'difficulty' && cat) {
    return (
      <PromptDifficulty
        category={cat}
        onBack={() => setPhase('category')}
        onBegin={({ entry, speed, size }) => {
          setRun({ entry, speed, size, totalSeconds: 0, words: 0 });
          setPhase('stage');
        }}
      />
    );
  }

  if (phase === 'stage' && run) {
    return (
      <PromptStage
        entry={run.entry}
        speed={run.speed}
        size={run.size}
        onExit={() => setPhase('difficulty')}
        onComplete={onCompleteRun}
      />
    );
  }

  if (phase === 'result' && run) {
    return (
      <PromptResult
        title={run.entry.title}
        totalSeconds={run.totalSeconds}
        words={run.words}
        onBackToMenu={() => setPhase('category')}
      />
    );
  }

  return <View style={styles.root} />;
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: inkPalette.base },
});
