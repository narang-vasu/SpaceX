import type { StackNavigationProp } from "@react-navigation/stack";
import type { RouteProp } from "@react-navigation/native";

export type Launch = {
  id: string;
  name: string;
  date_utc: string;
  success: boolean | null;
  links: {
    patch: { small?: string | null; large?: string | null };
  };
  launchpad?: string;
};

export type Launchpad = {
  id: string;
  name: string;
  full_name: string;
  locality?: string;
  region?: string;
  latitude: number;
  longitude: number;
};

export type RootStackParamList = {
  Splash: undefined;
  List: undefined;
  Detail: { launch: Launch }; // 👈 added params for Detail
};

// ✅ Navigation prop type for SplashScreen
export type SplashScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  "Splash"
>;

// ✅ Navigation + Route types for DetailScreen
export type DetailScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  "Detail"
>;
export type DetailScreenRouteProp = RouteProp<RootStackParamList, "Detail">;