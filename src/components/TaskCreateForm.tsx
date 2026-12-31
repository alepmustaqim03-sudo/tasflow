import type { TaskForm, TaskPriority } from "@/types/task";
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

interface TaskCreateFormProps {
  onSubmit: (form: TaskForm) => void;
  onCancel: () => void;
}

const priorities: TaskPriority[] = ["low", "medium", "high"];

const initialForm: TaskForm = {
  title: "",
  description: "",
  priority: "medium",
};

export default function TaskCreateForm({
  onSubmit,
  onCancel,
}: TaskCreateFormProps) {
  const [form, setForm] = useState<TaskForm>(initialForm);

  const handleFormChange = <K extends keyof TaskForm>(
    key: K,
    value: TaskForm[K],
  ): void => {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleSubmit = (): void => {
    if (!form.title.trim()) return;

    onSubmit({
      ...form,
      title: form.title.trim(),
      description: form.description.trim(),
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Task Title</Text>

      <TextInput
        style={styles.input}
        placeholder="Task Title"
        value={form.title}
        onChangeText={(text) => handleFormChange("title", text)}
      />

      <Text style={styles.label}>Description</Text>

      <TextInput
        style={styles.input}
        placeholder="Task Description"
        value={form.description}
        multiline
        onChangeText={(text) => handleFormChange("description", text)}
      />

      <Text style={styles.label}>Priority</Text>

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

      <Pressable
        style={[styles.button, !form.title.trim() && { opacity: 0.5 }]}
        disabled={!form.title.trim()}
        onPress={handleSubmit}
      >
        <Text style={styles.buttonText}>Create Task</Text>
      </Pressable>

      <Pressable style={styles.cancelButton} onPress={onCancel}>
        <Text>Cancel</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#334155",
  },
  cancelButton: {
    backgroundColor: "#F1F5F9",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    fontSize: 16,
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
});
