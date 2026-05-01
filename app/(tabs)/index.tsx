import React, { useState, useContext } from "react";
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { TransactionContext } from "../context/TransactionContext";
import { homeStyles as styles } from "../styles/global";
import Swipeable from "react-native-gesture-handler/Swipeable";

export default function HomeScreen() {
  const router = useRouter();
  const [isSearching, setIsSearching] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { transactions, userName, deleteTransaction } =
    useContext(TransactionContext);
  const recentTransactions = transactions.slice(0, 3);
  let totalIncome = 0;
  let totalExpense = 0;
  transactions.forEach((tx) => {
    // Strip out the +, -, ₹, and commas to get the raw number
    const rawNumber = parseFloat(tx.amount.replace(/[^0-9.]/g, ""));

    if (tx.amount.startsWith("+")) {
      totalIncome += rawNumber;
    } else {
      totalExpense += rawNumber;
    }
  });

  const totalBalance = totalIncome - totalExpense;
  const formatMoney = (amount: number) => {
    return `₹${amount.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* Header Section */}
        <View style={styles.header}>
          {!isSearching ? (
            <>
              <View>
                <Text style={styles.greeting}>Hello {userName}</Text>
                <Text style={styles.date}>May 2026</Text>
              </View>
              <View style={styles.headerIcons}>
                <TouchableOpacity onPress={() => setIsSearching(true)}>
                  <Ionicons
                    name="search"
                    size={24}
                    color="#FFF"
                    style={styles.icon}
                  />
                </TouchableOpacity>
                <Ionicons name="notifications-outline" size={24} color="#FFF" />
              </View>
            </>
          ) : (
            <View style={styles.searchContainer}>
              <TextInput
                style={styles.searchInput}
                placeholder="Search transactions..."
                placeholderTextColor="#8A8A9D"
                autoFocus
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
              <TouchableOpacity
                onPress={() => {
                  setIsSearching(false);
                  setSearchQuery("");
                }}
              >
                <Ionicons name="close" size={24} color="#FFF" />
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Yellow Card */}
        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>Total Balance</Text>
          {/* Use dynamic balance here */}
          <Text style={styles.balanceAmount}>{formatMoney(totalBalance)}</Text>

          <View style={styles.incomeExpenseRow}>
            <View style={styles.rowItem}>
              <View style={[styles.iconCircle, { backgroundColor: "#A3E4D7" }]}>
                <Ionicons name="arrow-down" size={16} color="#1E8449" />
              </View>
              <View>
                {/* Use dynamic income here */}
                <Text style={styles.statAmount}>
                  +{formatMoney(totalIncome)}
                </Text>
                <Text style={styles.statLabel}>Total Income</Text>
              </View>
            </View>

            <View style={styles.rowItem}>
              <View style={[styles.iconCircle, { backgroundColor: "#FADBD8" }]}>
                <Ionicons name="arrow-up" size={16} color="#C0392B" />
              </View>
              <View>
                {/* Use dynamic expense here */}
                <Text style={styles.statAmount}>
                  -{formatMoney(totalExpense)}
                </Text>
                <Text style={styles.statLabel}>Total Expenses</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Action Buttons Row */}
        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.actionBtn} activeOpacity={0.7}>
            <Ionicons name="add-circle" size={18} color="#A3E4D7" />
            <Text style={styles.actionText} numberOfLines={1}>
              Expense
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionBtn} activeOpacity={0.7}>
            <Ionicons name="add-circle" size={18} color="#FADBD8" />
            <Text style={styles.actionText} numberOfLines={1}>
              Income
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionBtnSync} activeOpacity={0.7}>
            <Ionicons name="sync" size={18} color="#FFF" />
            <Text style={styles.actionText} numberOfLines={1}>
              Sync
            </Text>
          </TouchableOpacity>
        </View>

        {/* Recent Transactions */}
        <View style={styles.transactionsHeader}>
          <Text style={styles.sectionTitle}> Recent Transactions</Text>
          <TouchableOpacity onPress={() => router.push("/transactions")}>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>

        {recentTransactions.map((item) => (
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
                  <Text style={styles.transactionTitle}>{item.title}</Text>
                  <Text style={styles.transactionSubtitle}>
                    {item.subtitle}
                  </Text>
                </View>
              </View>
              <Text
                style={[
                  styles.transactionAmount,
                  { color: item.amount.includes("+") ? "#A3E4D7" : "#FFF" },
                ]}
              >
                {item.amount}
              </Text>
            </View>
          </Swipeable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
