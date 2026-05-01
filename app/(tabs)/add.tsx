import React, { useState, useContext } from 'react';
import { View, Text, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { TransactionContext } from '../context/TransactionContext';
import { addStyles as styles } from '../styles/global';

const categories = [
  { id: '1', name: 'Food', icon: 'fast-food', color: '#E1F05E' },
  { id: '2', name: 'Transport', icon: 'car', color: '#A3E4D7' },
  { id: '3', name: 'Shopping', icon: 'cart', color: '#FADBD8' },
  { id: '4', name: 'Salary', icon: 'cash', color: '#1E8449' },
  { id: '5', name: 'Bills', icon: 'document-text', color: '#C0392B' },
];

export default function AddScreen() {
  const router = useRouter();
  const { addTransaction } = useContext(TransactionContext);
  
  const [type, setType] = useState<'expense' | 'income'>('expense');
  const [amount, setAmount] = useState('');
  const [title, setTitle] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('1');

  // comma system
  const handleAmountChange = (inputText: string) => {
    let cleaned = inputText.replace(/[^0-9.]/g, '');
    const parts = cleaned.split('.');
    if (parts.length > 2) {
      cleaned = parts[0] + '.' + parts.slice(1).join('');
    }
    if (parts[0]) {
      const parsed = parseInt(parts[0], 10);
      if (!isNaN(parsed)) {
        parts[0] = parsed.toLocaleString('en-IN');
      }
    }
    setAmount(parts.length > 1 ? `${parts[0]}.${parts[1]}` : parts[0]);
  };

  const handleSave = () => {
    if (!amount || !title) {
      alert("Please enter an amount and a note!");
      return;
    }
    const categoryDetails = categories.find(c => c.id === selectedCategory);
    const formattedAmount = `${type === 'income' ? '+' : '-'}₹${amount}`;

    addTransaction({
      title: title,
      subtitle: categoryDetails?.name || 'Other',
      amount: formattedAmount,
      icon: categoryDetails?.icon as any,
      color: categoryDetails?.color || '#FFF',
    });
    alert("Transaction Saved!");
    router.navigate("/");
    
    setAmount('');
    setTitle('');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
        style={{ flex: 1 }}
      >
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          
          <View style={styles.header}>
            <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
              <Ionicons name="arrow-back" size={24} color="#FFF" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Add Transaction</Text>
            <View style={{ width: 24 }} />
          </View>

          <View style={styles.toggleContainer}>
            <TouchableOpacity 
              style={[styles.toggleBtn, type === 'expense' && styles.expenseActive]}
              onPress={() => setType('expense')}
              activeOpacity={0.8}
            >
              <Text style={[styles.toggleText, type === 'expense' && { color: '#C0392B' }]}>Expense</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.toggleBtn, type === 'income' && styles.incomeActive]}
              onPress={() => setType('income')}
              activeOpacity={0.8}
            >
              <Text style={[styles.toggleText, type === 'income' && { color: '#1E8449' }]}>Income</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.amountContainer}>
            <Text style={styles.currencySymbol}>₹</Text>
            <TextInput
              style={styles.amountInput}
              placeholder="0.00"
              placeholderTextColor="#8A8A9D"
              keyboardType="numeric"
              value={amount}
              onChangeText={handleAmountChange}
              maxLength={15}
            />
          </View>

          <Text style={styles.sectionTitle}>Category</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
            {categories.map((cat) => (
              <TouchableOpacity 
                key={cat.id} 
                style={[styles.categoryCard, selectedCategory === cat.id && styles.categoryCardActive]}
                onPress={() => setSelectedCategory(cat.id)}
              >
                <View style={[styles.iconBox, { backgroundColor: cat.color + '20' }]}>
                  <Ionicons name={cat.icon as any} size={24} color={cat.color} />
                </View>
                <Text style={styles.categoryName}>{cat.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <Text style={styles.sectionTitle}>Transaction Note</Text>
          <TextInput
            style={styles.noteInput}
            placeholder="e.g. Groceries, Uber ride..."
            placeholderTextColor="#8A8A9D"
            value={title}
            onChangeText={setTitle}
          />
        </ScrollView>
        <View style={styles.footer}>
          <TouchableOpacity style={styles.saveButton} onPress={handleSave} activeOpacity={0.8}>
            <Text style={styles.saveButtonText}>Save Transaction</Text>
          </TouchableOpacity>
        </View>

      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}