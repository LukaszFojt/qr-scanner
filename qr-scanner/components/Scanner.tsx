import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Button,
  StyleSheet,
  Alert,
  Linking,
  Pressable
} from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Clipboard from "expo-clipboard";
import HistoryList from "./HistoryList";
import { MaterialIcons } from "@expo/vector-icons";
import { colors, globalStyles } from "@/styles/global";

type Props = {
  showScanner: boolean;
  onStart: () => void;
  onStop: () => void;
};

type ScanItem = {
  id: string;
  value: string;
  date: number;
};

const STORAGE_KEY = "qr_history";

export default function Scanner({ showScanner, onStart, onStop }: Props) {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [data, setData] = useState<string | null>(null);
  const [history, setHistory] = useState<ScanItem[]>([]);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (raw) setHistory(JSON.parse(raw));
  };

  const saveToHistory = async (value: string) => {
    const newItem: ScanItem = {
      id: Date.now().toString(),
      value,
      date: Date.now(),
    };
    const updated = [newItem, ...history].slice(0, 20);
    setHistory(updated);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const handleScan = async ({ data }: any) => {
    if (scanned) return;

    setScanned(true);
    setData(data);
    await saveToHistory(data);
    onStop();
  };

  const openSmart = (value: string) => {
    const clean = value.trim().replace(/\s/g, "");
    const isUrl = /^https?:\/\//i.test(clean) || clean.includes(".");
    if (isUrl) {
      let url = clean
        .replace("https:/", "https://")
        .replace("http:/", "http://");

      if (!/^https?:\/\//i.test(url)) url = "https://" + url;

      Linking.openURL(url);
      return;
    }
    const searchUrl =
      "https://www.google.com/search?q=" + encodeURIComponent(clean);

    Linking.openURL(searchUrl);
  };

  const copy = async () => {
    if (!data) return;
    await Clipboard.setStringAsync(data);
    Alert.alert("OK", "Skopiowano do schowka");
  };

  const deleteItem = async (id: string) => {
    Alert.alert(
      "Usuń kod",
      "Czy na pewno chcesz usunąć ten kod z historii?",
      [
        {
          text: "Anuluj",
          style: "cancel",
        },
        {
          text: "Usuń",
          style: "destructive",
          onPress: async () => {
            const updated = history.filter((item) => item.id !== id);
            setHistory(updated);
            await AsyncStorage.setItem(
              STORAGE_KEY,
              JSON.stringify(updated)
            );
          },
        },
      ]
    );
  };

  if (!permission) {
    return (
      <View style={globalStyles.center}>
        <Text>Ładowanie...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={globalStyles.center}>
        <Text>Brak dostępu do kamery</Text>
        <Button title="Zezwól" onPress={requestPermission} />
      </View>
    );
  }

  return (
    <View style={globalStyles.container}>
      {!showScanner && !scanned && (
        <View style={globalStyles.center}>
          <Text style={globalStyles.title}>QR Scanner</Text>
          <Button title="Rozpocznij skanowanie" onPress={onStart} />
        </View>
      )}

      {showScanner && !scanned && (
        <View style={styles.cameraContainer}>
          <CameraView
            style={styles.camera}
            onBarcodeScanned={handleScan}
            barcodeScannerSettings={{
              barcodeTypes: ["qr", "ean13", "code128"],
            }}
          />
        </View>
      )}

      {scanned && (
        <View style={styles.result}>
          <Text style={globalStyles.title}>Wynik</Text>
          <Text style={globalStyles.text}>{data}</Text>

          {/* Kopiuj kod */}
          <View style={globalStyles.containerHorizontal}>
            <Pressable 
              onPress={copy}
              style={globalStyles.button}
            >
              <MaterialIcons name="content-copy" size={22} color="white" />
              <Text style={globalStyles.text}>Kopiuj</Text>
            </Pressable>
            
            {/* Otwórz stronę kodu */}
            <Pressable
              onPress={() => data && openSmart(data)}
              style={globalStyles.button}
            >
              <MaterialIcons name="web" size={22} color="white" />
              <Text style={globalStyles.text}>Otwórz</Text>
            </Pressable>

            {/* Skanuj */}
            <Pressable
              onPress={() => {
                setScanned(false);
                setData(null);
                onStart();
              }}
              style={globalStyles.button}
            >
              <MaterialIcons name="qr-code-scanner" size={22} color="white" />
              <Text style={globalStyles.text}>Skanuj</Text>
            </Pressable>
          </View>
        </View>
      )}

      <HistoryList
        data={history}
        onPressItem={(value) => {
          setData(value);
          setScanned(true);
          onStop();
        }}
        onDeleteItem={deleteItem}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  cameraContainer: {
    flex: 1,
    maxHeight: "45%",
  },

  camera: {
    flex: 1,
  },

  result: {
    padding: 15,
    alignItems: "center",
  },
});