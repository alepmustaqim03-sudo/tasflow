import TaskCard from "@/components/TaskCard";
import { useTasks } from "@/context/TaskContext";
import type { Task, TaskForm, TaskPriority } from "@/types/task";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const initialTasks: Task[] = [
  {
    id: 1,
    title: "Learn Expo",
    description: "Understand Expo fundamentals",
    isCompleted: true,
    priority: "high",
  },
  {
    id: 2,
    title: "Learn TypeScript",
    description: "Practice data models",
    isCompleted: false,
    priority: "medium",
  },
  {
    id: 3,
    title: "Build TaskFlow",
    description: "Develop a cross-platform application",
    isCompleted: false,
    priority: "low",
  },
];

const priorities: TaskPriority[] = ["low", "medium", "high"];

const initialForm: TaskForm = {
  title: "",
  description: "",
  priority: "medium",
};

export default function HomeScreen() {
  const [form, setForm] = useState<TaskForm>(initialForm);
  const router = useRouter();

  const { tasks, addTask, deleteTask, toggleTask } = useTasks();

  const handleAddTask = (): void => {
    if (!form.title.trim()) return;

    addTask(form);
    setForm(initialForm);
  };

  const handleFormChange = <K extends keyof TaskForm>(
    key: K,
    value: TaskForm[K],
  ): void => {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleViewTask = (id: number): void => {
    console.log("Navigation to task : ", id)
    router.push({
      pathname: "/task/[id]",
      params: {
        id: id.toString(),
      },
    });
  };

  return (
    <SafeAreaView style={styles.container} edges={["top", "right", "left"]}>
      <Text style={styles.title}>TaskFlow</Text>
      <Text style={styles.subtitle}>Manage your daily task</Text>
      <TextInput
        style={styles.input}
        placeholder="Task Title"
        value={form.title}
        onChangeText={(text) => handleFormChange("title", text)}
      />
      <TextInput
        style={styles.input}
        placeholder="Task Description"
        value={form.description}
        onChangeText={(text) => handleFormChange("description", text)}
      />

      <View style={styles.priorityContainer}>
        {priorities.map((priority) => (
          <Pressable
            key={priority}
            onPress={() => handleFormChange("priority", priority)}
            style={[
              styles.priorityButton,
              form.priority === priority && styles.selectedPriority,
            ]}
          >
            <Text>{priority}</Text>
          </Pressable>
        ))}
      </View>

      <Pressable style={styles.button} onPress={handleAddTask}>
        <Text style={styles.buttonText}>Add Task</Text>
      </Pressable>

      <FlatList<Task>
        data={tasks}
        style={styles.list}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TaskCard
            task={item}
            onPress={(selectedTask) => {
              toggleTask(selectedTask.id);
            }}
            onDelete={deleteTask}
            onView={handleViewTask}
          />
        )}
        ListEmptyComponent={<Text>No task available</Text>}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#4366F1",
    marginTop: 16,
  },
  subtitle: {
    fontSize: 16,
    color: "#64748B",
    marginTop: 4,
    marginBottom: 24,
  },
  list: {
    flex: 1,
    width: "100%",
  },
  input: {
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    fontSize: 16,
  },
  button: {
    backgroundColor: "#4366F1",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 24,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  priorityContainer: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 16,
  },
  priorityButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    backgroundColor: "#F1F5F9",
    alignItems: "center",
  },
  selectedPriority: {
    backgroundColor: "#C7D2FE",
  },
});
