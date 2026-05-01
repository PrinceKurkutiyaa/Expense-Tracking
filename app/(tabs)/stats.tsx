import React, { useContext, useState } from 'react';
import { View, Text, ScrollView, Dimensions, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LineChart } from 'react-native-chart-kit';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Circle } from 'react-native-svg';
import { TransactionContext } from '../context/TransactionContext';
import { statsStyles as styles } from '../styles/global';

const screenWidth = Dimensions.get("window").width;

export default function StatsScreen() {
  const { transactions } = useContext(TransactionContext);
  const [activeTab, setActiveTab] = useState<'categories' | 'monthly'>('categories');
  const expenseTransactions = transactions.filter(tx => tx.amount.startsWith('-'));
  const totalExpense = expenseTransactions.reduce((sum, tx) => {
    return sum + parseFloat(tx.amount.replace(/[^0-9.]/g, ''));
  }, 0);

  const categoryMap: Record<string, any> = {};
  
  expenseTransactions.forEach(tx => {
    const catName = tx.subtitle;
    if (!categoryMap[catName]) {
      categoryMap[catName] = {
        name: catName, count: 0, total: 0, icon: tx.icon, color: tx.color || '#3498DB'
      };
    }
    categoryMap[catName].count += 1;
    categoryMap[catName].total += parseFloat(tx.amount.replace(/[^0-9.]/g, ''));
  });

  const sortedCategories = Object.values(categoryMap).sort((a, b) => b.total - a.total);

  const formatMoney = (amount: number) => {
    return `₹${amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  //SVG DONUT CHART MATH
  const radius = 80;
  const strokeWidth = 12;
  const circumference = 2 * Math.PI * radius;
  let cumulativePercent = 0;

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={{ padding: 4 }}>
          <Ionicons name="chevron-back" size={24} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Statistics</Text>
        <View style={styles.headerIcons}>
          <Ionicons name="search" size={22} color="#FFF" style={{ marginRight: 15 }} />
          <Ionicons name="notifications-outline" size={22} color="#FFF" />
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        
        {/* Segmented Toggle Switch */}
        <View style={styles.toggleContainer}>
          <TouchableOpacity 
            style={[styles.toggleBtn, activeTab === 'categories' && styles.toggleActive]}
            onPress={() => setActiveTab('categories')}
            activeOpacity={0.8}
          >
            <Text style={[styles.toggleText, activeTab === 'categories' && styles.toggleTextActive]}>
              Categories
            </Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.toggleBtn, activeTab === 'monthly' && styles.toggleActive]}
            onPress={() => setActiveTab('monthly')}
            activeOpacity={0.8}
          >
            <Text style={[styles.toggleText, activeTab === 'monthly' && styles.toggleTextActive]}>
              Monthly Spending
            </Text>
          </TouchableOpacity>
        </View>

        {activeTab === 'categories' ? (
          <>
            {/* Custom SVG Donut Chart */}
            <View style={styles.donutContainer}>
              <Svg height="200" width="200" viewBox="0 0 200 200">
                {/* Background Ring */}
                <Circle cx="100" cy="100" r={radius} stroke="#1C1C26" strokeWidth={strokeWidth} fill="transparent" />
            
                {totalExpense > 0 && sortedCategories.map((cat, index) => {
                  const percent = cat.total / totalExpense;
                  const strokeDasharray = `${percent * circumference} ${circumference}`;
                  const strokeDashoffset = -(cumulativePercent * circumference);
                  cumulativePercent += percent;
                  
                  return (
                    <Circle
                      key={index}
                      cx="100" cy="100" r={radius}
                      stroke={cat.color}
                      strokeWidth={strokeWidth}
                      fill="transparent"
                      strokeDasharray={strokeDasharray}
                      strokeDashoffset={strokeDashoffset}
                      strokeLinecap="round"
                      originX="100" originY="100" rotation="-90"
                    />
                  );
                })}
              </Svg>
              
              {/*Center Text*/}
              <View style={styles.donutCenter}>
                <Ionicons name="wallet" size={20} color="#E1F05E" />
                <Text style={styles.donutAmount}>{formatMoney(totalExpense)}</Text>
                <Text style={styles.donutDate}>May 2026</Text>
              </View>
            </View>

            <View style={styles.gridContainer}>
              {sortedCategories.length > 0 ? (
                sortedCategories.map((cat, index) => {
                  const percentage = ((cat.total / totalExpense) * 100).toFixed(0);
                  
                  return (
                    <View key={index} style={styles.gridCard}>
                      <View style={styles.cardHeader}>
                         <View style={[styles.iconBox, {backgroundColor: cat.color + '20'}]}>
                           <Ionicons name={cat.icon} size={16} color={cat.color} />
                         </View>
                         <View style={{ flex: 1 }}>
                           <Text style={styles.cardTitle} numberOfLines={1}>{cat.name}</Text>
                           <Text style={styles.cardSubtitle}>{cat.count} Transaction{cat.count > 1 ? 's' : ''}</Text>
                         </View>
                      </View>
                      
                      <Text style={styles.cardAmount}>-{formatMoney(cat.total)}</Text>
                      
                      <View style={styles.percentBox}>
                        <Ionicons name="pie-chart" size={14} color={cat.color} />
                        <Text style={[styles.percentText, { color: cat.color }]}>{percentage}%</Text>
                      </View>
                    </View>
                  )
                })
              ) : (
                <Text style={styles.emptyText}>No expenses recorded yet.</Text>
              )}
            </View>
          </>
        ) : (
          <>
            {/* MONTHLY SPENDING */}
            <View style={{ marginTop: 20 }}>
              <View style={styles.chartContainer}>
                <LineChart
                  data={{
                    labels: ["Jan", "Feb", "Mar", "Apr", "May"],
                    datasets: [{
                      data: [12000, 15000, 11000, 14000, totalExpense > 0 ? totalExpense : 10000],
                      color: (opacity = 1) => `rgba(225, 240, 94, ${opacity})`, 
                      strokeWidth: 3 
                    }]
                  }}
                  width={screenWidth - 40} 
                  height={220}
                  chartConfig={{
                    backgroundColor: "#1C1C26",
                    backgroundGradientFrom: "#1C1C26",
                    backgroundGradientTo: "#1C1C26",
                    decimalPlaces: 0,
                    color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`, 
                    labelColor: (opacity = 1) => `rgba(138, 138, 157, ${opacity})`, 
                    style: { borderRadius: 16 },
                    propsForDots: { r: "5", strokeWidth: "2", stroke: "#1C1C26" }
                  }}
                  bezier
                  style={{ marginVertical: 8, borderRadius: 16 }}
                />
              </View>
            </View>
          </>
        )}

      </ScrollView>
    </SafeAreaView>
  );
}