import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { StyleSheet } from 'react-native';
import { SQLiteProvider } from 'expo-sqlite';
import { StatusBar } from 'expo-status-bar';
import { initializeDatabase } from '../lib/database';

export default function RootLayout() {
  return (
    <SQLiteProvider databaseName="tasks.db" onInit={initializeDatabase}>
      <Tabs
        screenOptions={{
          headerStyle: styles.header,
          headerTintColor: '#fff',
          headerTitleStyle: styles.headerTitle,
          tabBarActiveTintColor: '#4A90D9',
          tabBarInactiveTintColor: '#8e8e93',
          tabBarStyle: styles.tabBar,
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: 'Home',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="home" size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="tasks"
          options={{
            title: 'Tasks',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="list" size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="add-tasks"
          options={{
            title: 'Add',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="add-circle" size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="task-detail"
          options={{
            title: 'Task Detail',
            href: null,
          }}
        />
      </Tabs>
      <StatusBar style="light" />
    </SQLiteProvider>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#4A90D9',
  },
  headerTitle: {
    fontWeight: 'bold',
  },
  tabBar: {
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    paddingBottom: 5,
    paddingTop: 5,
    height: 60,
  },
});
