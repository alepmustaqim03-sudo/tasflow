import TaskCreateForm from "@/components/TaskCreateForm";
import { useTasks } from "@/context/TaskContext";
import type { TaskForm } from "@/types/task";
import { useRouter } from "expo-router";
import { StyleSheet, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function CreateTaskScreen() {
  const router = useRouter();
  const { addTask } = useTasks();

  const handleCreateTask = (form: TaskForm): void => {
    addTask(form);
    handleClose();
  };

  const handleClose = (): void => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  };

  return (
    <SafeAreaView
      style={styles.container}
      edges={["left", "right", "bottom"]}
    >
      <ScrollView keyboardShouldPersistTaps="handled">
        <TaskCreateForm
          onSubmit={handleCreateTask}
          onCancel={handleClose}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#FFFFFF",
  },
});