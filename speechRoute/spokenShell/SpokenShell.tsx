import React from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { inkPalette } from '../themeInk/inkPalette';
import { BottomDeck } from './BottomDeck';
import { RouteHub, useRouteHub } from './RouteHub';
import { VenueTrail } from '../venueTrail/VenueTrail';
import { SavedNest } from '../savedNest/SavedNest';
import { MapField } from '../mapField/MapField';
import { ArticleHall } from '../articleHall/ArticleHall';
import { FactSpark } from '../factSpark/FactSpark';
import { PromptReader } from '../promptReader/PromptReader';
import { SavedVenueLine } from '../storageLine/SavedVenueLine';

const Switcher: React.FC = () => {
  const { tab } = useRouteHub();
  return (
    <View style={styles.swap}>
      {tab === 'places' && <VenueTrail />}
      {tab === 'saved' && <SavedNest />}
      {tab === 'map' && <MapField />}
      {tab === 'blog' && <ArticleHall />}
      {tab === 'facts' && <FactSpark />}
      {tab === 'prompt' && <PromptReader />}
    </View>
  );
};

export const SpokenShell: React.FC = () => {
  return (
    <SafeAreaProvider>
      <SavedVenueLine>
        <RouteHub>
          <View style={styles.root}>
            <StatusBar barStyle="light-content" backgroundColor={inkPalette.base} />
            <Switcher />
            <BottomDeck />
          </View>
        </RouteHub>
      </SavedVenueLine>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: inkPalette.base },
  swap: { flex: 1 },
});
