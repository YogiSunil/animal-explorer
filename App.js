import * as React from 'react';
import { Pressable, useColorScheme } from 'react-native';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

import store from './store';
import AnimalListScreen from './screens/AnimalListScreen';
import FavoritesScreen from './screens/FavoritesScreen';
import { setFavorites } from './features/animals/animalsSlice';
import { ThemeContext } from './ThemeContext';
import { lightTheme, darkTheme } from './theme';

const Tab = createBottomTabNavigator();

function RootNav({ theme, modeOverride, onCycleTheme }) {
  const dispatch = useDispatch();
  const favoritesCount = useSelector((state) => state.animals.favorites.length);

  const navigationTheme = React.useMemo(
    () => ({
      dark: theme.mode === 'dark',
      colors: {
        primary: theme.colors.primary,
        background: theme.colors.background,
        card: theme.colors.surface,
        text: theme.colors.text,
        border: theme.colors.border,
        notification: theme.colors.primary,
      },
      fonts: {
        regular: { fontFamily: 'System', fontWeight: '400' },
        medium: { fontFamily: 'System', fontWeight: '500' },
        bold: { fontFamily: 'System', fontWeight: '700' },
        heavy: { fontFamily: 'System', fontWeight: '800' },
      },
    }),
    [theme]
  );

  React.useEffect(() => {
    const loadFavorites = async () => {
      try {
        const stored = await AsyncStorage.getItem('favorites');
        if (stored) {
          dispatch(setFavorites(JSON.parse(stored)));
        }
      } catch (e) {
        console.warn('Failed to load favorites:', e);
      }
    };

    loadFavorites();
  }, [dispatch]);

  return (
    <NavigationContainer theme={navigationTheme}>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerTitleAlign: 'center',
          headerStyle: { backgroundColor: theme.colors.surface },
          headerTintColor: theme.colors.text,
          headerRight: () => (
            <Pressable
              onPress={onCycleTheme}
              style={{ marginRight: 14 }}
              accessibilityRole="button"
              accessibilityLabel="Toggle theme"
            >
              <Ionicons
                name={
                  modeOverride === null
                    ? 'phone-portrait-outline'
                    : theme.mode === 'dark'
                      ? 'moon'
                      : 'sunny'
                }
                size={20}
                color={theme.colors.text}
              />
            </Pressable>
          ),
          tabBarStyle: {
            backgroundColor: theme.colors.surface,
            borderTopColor: theme.colors.border,
          },
          tabBarIcon: ({ focused, color, size }) => {
            const icons = {
              Explore: focused ? 'paw' : 'paw-outline',
              Favorites: focused ? 'heart' : 'heart-outline',
            };
            return <Ionicons name={icons[route.name]} size={size} color={color} />;
          },
          tabBarActiveTintColor: theme.colors.primary,
          tabBarInactiveTintColor: theme.colors.inactive,
        })}
      >
        <Tab.Screen name="Explore" component={AnimalListScreen} />
        <Tab.Screen
          name="Favorites"
          component={FavoritesScreen}
          options={{
            tabBarBadge: favoritesCount > 0 ? favoritesCount : undefined,
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  const scheme = useColorScheme();
  const [modeOverride, setModeOverride] = React.useState(null);

  const resolvedMode = modeOverride ?? (scheme === 'dark' ? 'dark' : 'light');
  const theme = resolvedMode === 'dark' ? darkTheme : lightTheme;

  const handleCycleTheme = React.useCallback(() => {
    setModeOverride((current) => {
      if (current === null) return 'light';
      if (current === 'light') return 'dark';
      return null;
    });
  }, []);

  return (
    <Provider store={store}>
      <ThemeContext.Provider value={theme}>
        <RootNav theme={theme} modeOverride={modeOverride} onCycleTheme={handleCycleTheme} />
      </ThemeContext.Provider>
    </Provider>
  );
}