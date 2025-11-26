import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  FlatList, 
  StyleSheet,  
  Keyboard,
  ListRenderItem,
  ScrollView 
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import TaskItem, { Task } from '../components/TaskItem'; 
import { SafeAreaView } from 'react-native-safe-area-context';

const STORAGE_KEY = '@todo_list_data';

// Define filter types
type FilterType = 'all' | 'completed' | 'incomplete';

const Home = () => {
  const [taskText, setTaskText] = useState<string>('');
  const [tasks, setTasks] = useState<Task[]>([]);
  // NEW: State for filter
  const [filter, setFilter] = useState<FilterType>('all');

  useEffect(() => {
    loadTasks();
  }, []);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const saveTasks = async (currentTasks: Task[]) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(currentTasks));
    } catch (e) {
      console.error('Failed to save tasks', e);
    }
  };

  const loadTasks = async () => {
    try {
      const storedTasks = await AsyncStorage.getItem(STORAGE_KEY);
      if (storedTasks) {
        setTasks(JSON.parse(storedTasks));
      }
    } catch (e) {
      console.error('Failed to load tasks', e);
    }
  };

  const addTask = () => {
    if (taskText.trim().length === 0) return;

    const newTask: Task = {
      id: Date.now().toString(),
      title: taskText,
      completed: false, // Default is Incomplete (Yellow)
    };

    setTasks([...tasks, newTask]);
    setTaskText('');
    Keyboard.dismiss();
  };

  const toggleTask = (taskId: string) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (taskId: string) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  // NEW: Helper to get tasks based on current filter
  const getFilteredTasks = () => {
    if (filter === 'completed') {
      return tasks.filter(task => task.completed);
    }
    if (filter === 'incomplete') {
      return tasks.filter(task => !task.completed);
    }
    return tasks; // 'all'
  };

  const renderItem: ListRenderItem<Task> = ({ item }) => (
    <TaskItem task={item} onToggle={toggleTask} onDelete={deleteTask} />
  );

  // NEW: Component for the Filter Buttons
  const FilterButton = ({ title, value }: { title: string, value: FilterType }) => (
    <TouchableOpacity 
      style={[
        styles.filterButton, 
        filter === value && styles.filterButtonActive
      ]}
      onPress={() => setFilter(value)}
    >
      <Text style={[
        styles.filterText, 
        filter === value && styles.filterTextActive
      ]}>
        {title}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.contentContainer}>
        <Text style={styles.header}>My Tasks</Text>
        
        {/* Input Area */}
        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.input}
            placeholder="Add a new task..."
            value={taskText}
            onChangeText={setTaskText}
          />
          <TouchableOpacity style={styles.addButton} onPress={addTask}>
            <Text style={styles.addButtonText}>+</Text>
          </TouchableOpacity>
        </View>

        {/* NEW: Filter Tabs */}
        <View style={styles.filterContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <FilterButton title="All" value="all" />
            <FilterButton title="Incomplete" value="incomplete" />
            <FilterButton title="Completed" value="completed" />
          </ScrollView>
        </View>

        {/* Task List (Using Filtered Data) */}
        <FlatList
          data={getFilteredTasks()}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
          ListEmptyComponent={
            <Text style={styles.emptyText}>
              No {filter === 'all' ? '' : filter} tasks found.
            </Text>
          }
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  contentContainer: {
    padding: 20,
    flex: 1,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  inputWrapper: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 15,
    fontSize: 16,
    marginRight: 10,
  },
  addButton: {
    backgroundColor: '#2196F3', 
    justifyContent: 'center',
    alignItems: 'center',
    width: 50,
    borderRadius: 12,
  },
  addButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 24,
  },
  // Filter Styles
  filterContainer: {
    marginBottom: 15,
    flexDirection: 'row',
  },
  filterButton: {
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    marginRight: 10,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  filterButtonActive: {
    backgroundColor: '#e3f2fd',
    borderColor: '#2196F3',
  },
  filterText: {
    color: '#666',
    fontWeight: '600',
  },
  filterTextActive: {
    color: '#2196F3',
  },
  emptyText: {
    textAlign: 'center',
    color: '#999',
    marginTop: 40,
    fontSize: 16,
    fontStyle: 'italic',
  },
});

export default Home;