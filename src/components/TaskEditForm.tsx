import type {
  Task,
  TaskPriority,
  TaskEditForm as TaskEditFormData,
} from "@/types/task";

import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  Switch,
  StyleSheet,
} from "react-native";

interface TaskEditFromProps {
  task: Task;
  onSave: (form: TaskEditFormData) => void;
  onCancel: () => void;
}

const priorities: TaskPriority[] = ["low", "medium", "high"];

export default function TaskEditForm({
  task,
  onSave,
  onCancel,
}: TaskEditFromProps) {
  const [form, setForm] = useState<TaskEditFormData>({
    title: task.title,
    description: task.description,
    priority: task.priority,
    isCompleted: task.isCompleted,
  });

  const handleFormChange = < K extends keyof TaskEditFormData,>(
    key:K,
    value : TaskEditFormData[K],
  ):void => {
    setForm(prev =>({
        ...prev,
        [key] : value,
    }));
  };

  const handleSave = () : void => {
    if (!form.title.trim()) return;

    onSave({
        ...form,
        title: form.title.trim(),
        description : form.description.trim(),
    })
  }

return (
  <View style={styles.container}>
    <Text style={styles.label}>Title</Text>

    <TextInput
      style={styles.input}
      value={form.title}
      onChangeText={text =>
        handleFormChange("title", text)
      }
    />

    <Text style={styles.label}>Description</Text>

    <TextInput
      style={styles.input}
      value={form.description}
      multiline
      onChangeText={text =>
        handleFormChange("description", text)
      }
    />

    <Text style={styles.label}>Priority</Text>

    <View style={styles.priorityContainer}>
      {priorities.map(priority => (
        <Pressable
          key={priority}
          onPress={() =>
            handleFormChange("priority", priority)
          }
          style={[
            styles.priorityButton,
            form.priority === priority &&
              styles.selectedPriority,
          ]}
        >
          <Text>{priority}</Text>
        </Pressable>
      ))}
    </View>

    <View style={styles.statusContainer}>
      <Text>Completed</Text>

      <Switch
        value={form.isCompleted}
        onValueChange={value =>
          handleFormChange("isCompleted", value)
        }
      />
    </View>

    <Pressable
      style={[
        styles.saveButton,
        !form.title.trim() && { opacity: 0.5 },
      ]}
      onPress={handleSave}
      disabled={!form.title.trim()}
    >
      <Text style={styles.saveText}>
        Save Changes
      </Text>
    </Pressable>

    <Pressable
      style={styles.cancelButton}
      onPress={onCancel}
    >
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
  input: {
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
  },
  priorityContainer: {
    flexDirection: "row",
    gap: 8,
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
  statusContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  saveButton: {
    backgroundColor: "#4366F1",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  saveText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 16,
  },
  cancelButton: {
    padding: 14,
    borderRadius: 12,
    backgroundColor: "#F1F5F9",
    alignItems: "center",
  },
});