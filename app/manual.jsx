import React, { useState } from "react";
import { View, StyleSheet, ActivityIndicator, Pressable, Text } from "react-native";
import { WebView } from "react-native-webview";
import { useRouter } from "expo-router";
import { useAuth, rolActivo, ROLES } from "@/modules/auth";

// Importamos los 4 manuales
import { manualAprendizHTML } from "../assets/manual/manual-aprendiz/contenido";
import { manualInstructorHTML } from "../assets/manual/manual-instructor/contenido";
import { manualCuentadanteHTML } from "../assets/manual/manual-cuentadante/contenido";
import { manualAdministradorHTML } from "../assets/manual/manual-administrador/contenido";

export default function ManualScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);

  const rol = rolActivo ? rolActivo(user) || "aprendiz" : "aprendiz";

  // Selecciona el manual según el rol
  let htmlContent = manualAprendizHTML;
  if (rol === "instructor") htmlContent = manualInstructorHTML;
  else if (rol === "cuentadante") htmlContent = manualCuentadanteHTML;
  else if (rol === ROLES.ADMIN) htmlContent = manualAdministradorHTML;

  return (
    <View style={styles.container}>
      <View style={styles.topbar}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backBtnText}>← Volver</Text>
        </Pressable>
        <Text style={styles.title}>Manual · {rol}</Text>
      </View>

      <WebView
        source={{ html: htmlContent }}
        style={styles.webview}
        originWhitelist={["*"]}
        javaScriptEnabled
        domStorageEnabled
        onLoadEnd={() => setLoading(false)}
      />

      {loading && (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color="#39A900" />
          <Text style={styles.loaderText}>Cargando manual...</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F3F6F1" },
  topbar: {
    flexDirection: "row", alignItems: "center",
    paddingHorizontal: 16, paddingVertical: 12, paddingTop: 48,
    backgroundColor: "#278A24", gap: 12,
  },
  backBtn: {
    paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10,
    backgroundColor: "rgba(255,255,255,.2)",
  },
  backBtnText: { color: "#fff", fontWeight: "700" },
  title: { color: "#fff", fontSize: 16, fontWeight: "800", textTransform: "capitalize" },
  webview: { flex: 1, backgroundColor: "#fff" },
  loader: {
    position: "absolute", top: 100, left: 0, right: 0, bottom: 0,
    justifyContent: "center", alignItems: "center",
  },
  loaderText: { marginTop: 12, color: "#5F6D60", fontWeight: "600" },
});