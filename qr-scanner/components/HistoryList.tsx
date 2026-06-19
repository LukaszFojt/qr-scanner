import React from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { colors, globalStyles } from "@/styles/global";

type ScanItem = {
  id: string;
  value: string;
  date: number;
};

type Props = {
  data: ScanItem[];
  onPressItem: (value: string) => void;
  onDeleteItem: (id: string) => void;
};

// Formatka dat
const formatDate = (timestamp: number) => {
  const date = new Date(timestamp);
  return date.toLocaleString("pl-PL", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export default function HistoryList({
  data,
  onPressItem,
  onDeleteItem,
}: Props) {
  return (
    <View style={globalStyles.mainContainer}>
      <View style={globalStyles.containerHorizontal}>
        <MaterialIcons name="history" size={24} color="white" />
        <Text style={globalStyles.header}>Historia skanów</Text>
      </View>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <TouchableOpacity
              style={styles.textWrap}
              onPress={() => onPressItem(item.value)}>
              <Text numberOfLines={1} style={globalStyles.text}>
                {item.value}
              </Text>
              <Text style={globalStyles.secondaryText}>
                {formatDate(item.date)}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => onDeleteItem(item.id)}>
            <MaterialIcons name="delete" size={24} color={colors.alert} />
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    backgroundColor: "#334155",
    padding: 10,
    borderRadius: 8,
    marginBottom: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  textWrap: {
    flex: 1,
    marginRight: 10,
  },
});