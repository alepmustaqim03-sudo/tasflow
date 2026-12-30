import type { Task } from "@/types/task";
import { Pressable, StyleSheet, Text, View } from "react-native";

interface TaskCardProps {
  task: Task;
  onPress?: (task: Task) => void;
  onDelete?: (id: number) => void;
  onView?: (id: number) => void;
}

export default function TaskCard({
  task,
  onPress,
  onDelete,
  onView,
}: TaskCardProps) {
  return (
    <View style={styles.card}>
      <Pressable onPress={() => onPress?.(task)}>
        <Text>{task.title}</Text>
        <Text>{task.description}</Text>
        <Text>Priority : {task.priority}</Text>
        <Text>Status: {task.isCompleted ? "Completed" : "Pending"}</Text>
      </Pressable>

      <View style={styles.actionContainer}>
        <Pressable style={styles.viewButton} onPress={() => onView?.(task.id)}>
          <Text style={styles.viewText}>View Details</Text>
        </Pressable>
        <Pressable
          style={styles.deleteButton}
          onPress={() => onDelete?.(task.id)}
        >
          <Text style={styles.deleteText}>Delete</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    backgroundColor: "#F1F5F9",
    width: "100%",
  },
  actionContainer: {
    flexDirection: "row",
    gap: 8,
    marginTop: 12,
  },
  viewButton: {
    flex: 1,
    backgroundColor: "#E0E7FF",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#4366F1",
  },
  viewText: {
    color: "#4366F1",
    fontWeight: "600",
  },
  deleteButton: {
    flex: 1,
    backgroundColor: "#FEE2E2",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#DC2625",
  },
  deleteText: {
    color: "#DC2625",
    fontWeight: "600",
  },
});
