import { useTasks } from "@/context/TaskContext";
import { useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import TaskEditForm from "@/components/TaskEditForm";
import type { TaskEditForm as TaskEditFormData } from "@/types/task";
import { useState } from "react";

export default function TaskDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { tasks,updateTask } = useTasks();
  const [isEditing, setIsEditing] = useState<boolean>(false);


  const handleSaveTask = (form: TaskEditFormData) : void => {
    updateTask(task?.id,form);
    setIsEditing(false);
  }


  const taskId = Number(id);
  const task = tasks.find((item) => item.id === taskId);

  if (!task) {
    return (
      <SafeAreaView style={styles.container}>
        <Text>Task not found</Text>
      </SafeAreaView>
    );
  }

return (
  <SafeAreaView
    style={styles.container}
    edges={["left", "right", "bottom"]}
  >
    {isEditing ? (
      <TaskEditForm
        task={task}
        onSave={handleSaveTask}
        onCancel={() => setIsEditing(false)}
      />
    ) : (
      <>
        <Text style={styles.title}>
          {task.title}
        </Text>

        <Text>Task ID: {task.id}</Text>

        <Text>
          Description: {task.description}
        </Text>

        <Text>Priority: {task.priority}</Text>

        <Text>
          Status: {task.isCompleted
            ? "Completed"
            : "Pending"}
        </Text>

        <Pressable
          style={styles.editButton}
          onPress={() => setIsEditing(true)}
        >
          <Text style={styles.editButtonText}>
            Edit Task
          </Text>
        </Pressable>
      </>
    )}
  </SafeAreaView>
);
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#FFFFFF",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color:"#023E8A"
  },
  editButton: {
  backgroundColor: "#4366F1",
  padding: 14,
  borderRadius: 12,
  alignItems: "center",
  marginTop: 16,
},
editButtonText: {
  color: "#FFFFFF",
  fontSize: 16,
  fontWeight: "600",
},
});
