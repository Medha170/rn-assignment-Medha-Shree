import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import React from "react";

export interface Task {
  id: string;
  title: string;
  completed: boolean;
};

interface TaskItemProps {
  task: Task;
  onToggle: (id: Task["id"]) => void;
  onDelete: (id: Task["id"]) => void;
}

export const TaskItem =({ task, onToggle, onDelete } : TaskItemProps) => {
  return (
    <View style={styles.itemContainer}>
      <TouchableOpacity
        onPress={() => onToggle(task.id)}
        style={styles.textContainer}
      >
        <Text style={[styles.text, task.completed && styles.completedText]}>
          {task.title}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => onDelete(task.id)}>
        <Text style={styles.deleteText}>Delete</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  itemContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 15,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderColor: "#eee",
    alignItems: "center",
  },
  textContainer: {
    flex: 1,
  },
  text: {
    fontSize: 16,
    color: "#333",
  },
  completedText: {
    textDecorationLine: "line-through",
    color: "#aaa",
  },
  deleteText: {
    color: "red",
    fontWeight: "600",
    marginLeft: 10,
  },
});
