import {
  Modal,
  View,
  Text,
  Pressable,
  Image,
  ScrollView,
} from "react-native";
import { Fragment, useEffect, useRef, useState } from "react";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { Avatar, Badge } from "@/shared/ui";
import { COLORS, LOGO_BLANCO } from "@/shared/theme";
import { useAuth } from "@/modules/auth/AuthProvider";
import ConfirmarCerrarSesion from "@/modules/auth/components/ConfirmarCerrarSesion";
import RoleSwitcher from "@/modules/auth/components/RoleSwitcher";
import { ROLE_LABELS, rolesAprobados } from "@/modules/auth/roles";
import { portalDeUsuario, profileDeUsuario } from "./portals";

const MENU_GREEN = "#176B49";

function MenuSection({ title, children }) {
  return (
    <View className="mb-4">
      <Text className="text-[10px] font-extrabold tracking-[1.5px] text-gray-400 px-3 mb-2">
        {title}
      </Text>
      {children}
    </View>
  );
}

function MenuItem({ icon, label, description, onPress, danger, active }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      className="flex-row items-center rounded-2xl px-3 py-3 mb-1.5"
      style={{
        backgroundColor: danger
          ? "#FEF2F2"
          : active
            ? "#EAF3EE"
            : "transparent",
      }}
    >
      <View
        className="w-10 h-10 rounded-xl items-center justify-center"
        style={{
          backgroundColor: danger ? "#FEE2E2" : active ? "#D5E9DC" : "#F1F5F2",
        }}
      >
        <Ionicons
          name={icon}
          size={20}
          color={danger ? COLORS.danger : MENU_GREEN}
        />
      </View>

      <View className="flex-1 ml-3">
        <Text
          numberOfLines={1}
          className={`font-bold text-[14px] ${danger ? "text-red-600" : "text-gray-800"}`}
        >
          {label}
        </Text>
        {description ? (
          <Text numberOfLines={1} className="text-gray-500 text-xs mt-1">
            {description}
          </Text>
        ) : null}
      </View>

      {!danger ? (
        <Ionicons
          name="chevron-forward"
          size={17}
          color={active ? MENU_GREEN : COLORS.gray400}
        />
      ) : null}
    </Pressable>
  );
}

export default function SideMenu({ visible, onClose }) {
  const router = useRouter();
  const { user } = useAuth();
  const portal = portalDeUsuario(user);
  const [confirmar, setConfirmar] = useState(false);
  const [cambiarRol, setCambiarRol] = useState(false);
  const pendingHref = useRef(null);

  useEffect(() => {
    if (visible || !pendingHref.current) return;

    const href = pendingHref.current;
    pendingHref.current = null;
    const timer = setTimeout(() => router.navigate(href), 250);
    return () => clearTimeout(timer);
  }, [router, visible]);

  const ir = (href) => {
    pendingHref.current = href;
    onClose();
  };

  return (
    <>
      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={onClose}
        statusBarTranslucent
      >
        <SafeAreaProvider>
          <SafeAreaView edges={["top"]} className="flex-1 flex-row bg-transparent">
            <View className="w-[80%] max-w-[340px] h-full bg-white">
              <View
                className="px-5 pt-4 pb-5"
                style={{ backgroundColor: MENU_GREEN }}
              >
                <View className="flex-row items-center justify-between">
                  <View className="flex-row items-center">
                    <View className="w-10 h-10 rounded-2xl items-center justify-center bg-white/15">
                      <Image
                        source={LOGO_BLANCO}
                        style={{ width: 25, height: 25 }}
                        resizeMode="contain"
                      />
                    </View>
                    <Text className="text-xl font-extrabold text-white ml-2">
                      StockMind
                    </Text>
                  </View>

                  <Pressable
                    onPress={onClose}
                    hitSlop={10}
                    accessibilityRole="button"
                    accessibilityLabel="Cerrar menú"
                    className="w-10 h-10 items-center justify-center rounded-full bg-white/15 active:bg-white/25"
                  >
                    <Ionicons name="close" size={22} color={COLORS.white} />
                  </Pressable>
                </View>

                <View className="flex-row items-center mt-5 rounded-2xl bg-white/10 px-3 py-3">
                  <View className="rounded-full border-2 border-white/40 p-0.5">
                    <Avatar name={user?.nombre} size={42} variant="light" />
                  </View>
                  <View className="flex-1 ml-3">
                    <Text
                      className="text-white font-bold text-[15px]"
                      numberOfLines={1}
                    >
                      {user?.nombre}
                    </Text>
                    <Text
                      className="text-green-100 text-xs mt-0.5"
                      numberOfLines={1}
                    >
                      {user?.correo}
                    </Text>
                  </View>
                </View>
              </View>

              <ScrollView
                className="flex-1"
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{
                  paddingHorizontal: 12,
                  paddingTop: 20,
                  paddingBottom: 16,
                }}
              >
                <MenuSection title="PRINCIPAL">
                  <MenuItem
                    icon="person-circle-outline"
                    label="Mi perfil"
                    description={user?.rolLabel}
                    onPress={() => ir(profileDeUsuario(user))}
                  />

                  {rolesAprobados(user).length > 1 ? (
                    <MenuItem
                      icon="swap-horizontal-outline"
                      label="Cambiar de rol"
                      description={rolesAprobados(user)
                        .map((r) => ROLE_LABELS[r.rol] ?? r.rol)
                        .join(", ")}
                      onPress={() => setCambiarRol(true)}
                    />
                  ) : null}
                </MenuSection>

                <View className="h-px bg-gray-100 mx-2 mb-4" />

                {portal?.menuSections?.length ? (
                  portal.menuSections.map((section) => (
                    <Fragment key={section.title}>
                      <MenuSection title={section.title}>
                        {section.items.map((item) => (
                          <MenuItem
                            key={item.href}
                            {...item}
                            onPress={() => ir(item.href)}
                          />
                        ))}
                      </MenuSection>
                      <View className="h-px bg-gray-100 mx-2 mb-4" />
                    </Fragment>
                  ))
                ) : (
                  <>
                    <MenuSection title={portal?.menuTitle ?? "HERRAMIENTAS"}>
                      {portal?.menu.map((item) => (
                        <MenuItem
                          key={item.href}
                          {...item}
                          onPress={() => ir(item.href)}
                        />
                      ))}
                    </MenuSection>
                    <View className="h-px bg-gray-100 mx-2 mb-4" />
                  </>
                )}

                <MenuSection title="AYUDA">
                  <MenuItem
                    icon="book-outline"
                    label="Manual de usuario"
                    description="Guía rápida de la app"
                    onPress={() => ir("/manual")}
                    active
                  />
                  <MenuItem
                    icon="information-circle-outline"
                    label="Acerca de StockMind"
                    description="Versión e información"
                    onPress={() => ir("/acerca")}
                  />
                </MenuSection>
              </ScrollView>

              <SafeAreaView edges={["bottom"]} className="bg-white">
                <View className="px-3 border-t border-gray-100 pt-3 pb-2">
                  <MenuItem
                    icon="log-out-outline"
                    label="Cerrar sesión"
                    description="Salir de tu cuenta"
                    danger
                    onPress={() => {
                      onClose();
                      setConfirmar(true);
                    }}
                  />
                  <View className="items-center mt-2">
                    <Badge label="SENA · Regional Cauca" tone="neutral" />
                  </View>
                </View>
              </SafeAreaView>
            </View>

            <Pressable
              className="flex-1 bg-black/40"
              onPress={onClose}
              accessibilityLabel="Cerrar menú"
            />
          </SafeAreaView>
        </SafeAreaProvider>
      </Modal>

      <ConfirmarCerrarSesion
        visible={confirmar}
        onClose={() => setConfirmar(false)}
      />

      <RoleSwitcher
        visible={cambiarRol}
        onClose={() => setCambiarRol(false)}
      />
    </>
  );
}