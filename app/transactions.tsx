import React, { useContext } from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import Swipeable from "react-native-gesture-handler/Swipeable";
import { TransactionContext } from "./context/TransactionContext";
import { homeStyles as styles } from "./styles/global";

export default function AllTransactionsScreen() {
  const router = useRouter();
  const { transactions, deleteTransaction } = useContext(TransactionContext);

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: "#12121A" }]}
      edges={["top", "left", "right"]}
    >
      {/* Header with Back Button */}
      <View style={[styles.header, { marginBottom: 20 }]}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={{ padding: 8, backgroundColor: "#1C1C26", borderRadius: 12 }}
        >
          <Ionicons name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
        <Text style={{ color: "#FFF", fontSize: 18, fontWeight: "bold" }}>
          All Transactions
        </Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        {transactions.length === 0 ? (
          <Text
            style={{ color: "#8A8A9D", textAlign: "center", marginTop: 20 }}
          >
            No transactions yet.
          </Text>
        ) : (
          transactions.map((item) => (
            <Swipeable
              key={item.id}
              renderRightActions={() => (
                <TouchableOpacity
                  style={styles.deleteAction}
                  onPress={() => deleteTransaction(item.id)}
                >
                  <Ionicons name="trash" size={24} color="#FFF" />
                </TouchableOpacity>
              )}
            >
              <View style={styles.transactionItem}>
                <View style={styles.transactionLeft}>
                  <View
                    style={[
                      styles.transactionIcon,
                      { backgroundColor: "#1C1C26" },
                    ]}
                  >
                    <Ionicons name={item.icon} size={20} color={item.color} />
                  </View>
                  <View>
                    <Text style={styles.transactionTitle}>
                      {String(item.title)}
                    </Text>
                    <Text style={styles.transactionSubtitle}>
                      {String(item.subtitle)}
                    </Text>
                  </View>
                </View>
                <Text
                  style={[
                    styles.transactionAmount,
                    { color: item.amount.includes("+") ? "#A3E4D7" : "#FFF" },
                  ]}
                >
                  {String(item.amount)}
                </Text>
              </View>
            </Swipeable>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
