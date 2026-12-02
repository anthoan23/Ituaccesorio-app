import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer, type NavigatorScreenParams } from "@react-navigation/native";
import { useSelector } from "react-redux";
import { StyleSheet } from "react-native";

import CatalogoScreen from "@/screens/catalogo";
import TradeInScreen from "@/screens/tradein";
import CarritoScreen from "@/screens/carrito";
import LoginScreen from "@/screens/login";
import RegistroPaso1 from "@/screens/registro-paso1";
import RegistroPaso2 from "@/screens/registro-paso2";
import CheckoutScreen from "@/screens/checkout";
import PagoExitosoScreen from "@/screens/pago-exitoso";
import PerfilScreen from "@/screens/perfil";
import ProductoScreen from "@/screens/producto";
import { colors, fontFamily } from "@/theme";
import { seleccionarCantidadTotal } from "@/store";
import type { RootState } from "@/store";

export type RootStackParams = {
  Login: undefined;
  RegistroPaso1: undefined;
  RegistroPaso2: undefined;
  Tabs: NavigatorScreenParams<TabsParams>;
  Checkout: undefined;
  PagoExitoso: { factura: string; montoUsd: number } | undefined;
  Producto: { id: number };
};

export type TabsParams = {
  Catalogo: undefined;
  TradeIn: undefined;
  Carrito: undefined;
  Perfil: undefined;
};

const Stack = createNativeStackNavigator<RootStackParams>();
const Tabs = createBottomTabNavigator<TabsParams>();

/** Barra inferior: Catálogo | Trade-In | Carrito (con badge desde Redux). */
function BarraTabs() {
  const cantidad = useSelector(seleccionarCantidadTotal);

  return (
    <Tabs.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.yellow,
        tabBarInactiveTintColor: colors.textSoft,
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabLabel,
        tabBarIcon: ({ color, focused }) => {
          const iconos: Record<keyof TabsParams, keyof typeof Ionicons.glyphMap> = {
            Catalogo: "grid-outline",
            TradeIn: "swap-horizontal-outline",
            Carrito: "cart-outline",
            Perfil: "person-outline",
          };
          const nombre = iconos[route.name as keyof TabsParams];
          return <Ionicons name={nombre} size={22} color={focused ? colors.yellow : color} />;
        },
      })}
    >
      <Tabs.Screen name="Catalogo" component={CatalogoScreen} options={{ title: "Catálogo" }} />
      <Tabs.Screen name="TradeIn" component={TradeInScreen} options={{ title: "Trade-In" }} />
      <Tabs.Screen
        name="Carrito"
        component={CarritoScreen}
        options={{
          title: "Carrito",
          tabBarBadge: cantidad > 0 ? cantidad : undefined,
          tabBarBadgeStyle: styles.badge,
        }}
      />
      <Tabs.Screen name="Perfil" component={PerfilScreen} options={{ title: "Perfil" }} />
    </Tabs.Navigator>
  );
}

export default function AppNavigator() {
  const logueado = useSelector((s: RootState) => s.auth.logueado);

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg } }}>
        {!logueado ? (
          <>
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="RegistroPaso1" component={RegistroPaso1} />
            <Stack.Screen name="RegistroPaso2" component={RegistroPaso2} />
          </>
        ) : (
          <>
            <Stack.Screen name="Tabs" component={BarraTabs} />
            <Stack.Screen name="Checkout" component={CheckoutScreen} />
            <Stack.Screen name="PagoExitoso" component={PagoExitosoScreen} />
            <Stack.Screen name="Producto" component={ProductoScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.bgDeep,
    borderTopColor: colors.border,
    borderTopWidth: 1,
    height: 64,
    paddingTop: 6,
  },
  tabLabel: { fontFamily: fontFamily.bodyMedium, fontSize: 11 },
  badge: { backgroundColor: colors.yellow, color: colors.ink, fontFamily: fontFamily.bodyBold, fontSize: 10 },
});
