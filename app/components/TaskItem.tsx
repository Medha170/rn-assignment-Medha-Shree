import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export interface Task {
  id: string;
  title: string;
  completed: boolean;
}

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const TaskItem = ({ task, onToggle, onDelete }: TaskItemProps) => {
  return (
    <View style={[
      styles.card, 
      // Dynamic Background: Yellow (In Progress) vs Green (Completed)
      { backgroundColor: task.completed ? '#DCEDC8' : '#FFF9C4' }
    ]}>
      
      {/* 1. Task Text Area (No longer clickable for toggle) */}
      <View style={styles.textContainer}>
        <Text style={[styles.text, task.completed && styles.completedText]}>
          {task.title}
        </Text>
        <Text style={styles.statusLabel}>
          {task.completed ? 'Completed' : 'In Progress'}
        </Text>
      </View>

      {/* 2. Action Buttons Area */}
      <View style={styles.buttonsContainer}>
        
        {/* BUTTON 1: Mark Complete / Undo */}
        <TouchableOpacity 
          onPress={() => onToggle(task.id)} 
          style={[styles.button, styles.doneButton]}
        >
          <Text style={styles.doneButtonText}>
            {task.completed ? "Undo" : "Done"}
          </Text>
        </TouchableOpacity>

        {/* BUTTON 2: Delete */}
        <TouchableOpacity 
          onPress={() => onDelete(task.id)} 
          style={[styles.button, styles.deleteButton]}
        >
          <Text style={styles.deleteText}>Delete</Text>
        </TouchableOpacity>

      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15,
    marginVertical: 6,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 3,
  },
  textContainer: {
    flex: 1, // Takes up remaining space on the left
    paddingRight: 10,
  },
  text: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  completedText: {
    textDecorationLine: 'line-through',
    opacity: 0.6,
  },
  statusLabel: {
    fontSize: 11,
    color: '#666',
    marginTop: 4,
    textTransform: 'uppercase',
    fontWeight: '700',
    opacity: 0.7,
  },
  buttonsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8, // Adds space between the two buttons
  },
  button: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  // "Done" Button Styles
  doneButton: {
    backgroundColor: 'rgba(0,0,0,0.05)', // Subtle background
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.1)',
  },
  doneButtonText: {
    color: '#2E7D32', // Dark Green
    fontWeight: '700',
    fontSize: 13,
  },
  // "Delete" Button Styles
  deleteButton: {
    backgroundColor: '#ffcdd2', // Light Red background
  },
  deleteText: {
    color: '#c62828', // Dark Red text
    fontWeight: '700',
    fontSize: 13,
  },
});

export default TaskItem;