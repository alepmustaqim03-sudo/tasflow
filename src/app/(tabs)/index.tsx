import TaskCard from "@/components/TaskCard";
import { useTasks } from "@/context/TaskContext";
import type {
  Task,
  TaskForm,
  TaskPriority,
  TaskPriorityFilter,
  TaskSortOption,
  TaskStatusFilter,
} from "@/types/task";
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

const statusFilters: TaskStatusFilter[] = ["all", "pending", "completed"];

const priorityFilters: TaskPriorityFilter[] = ["all", ...priorities];

const priorityRank: Record<TaskPriority, number> = {
  low: 1,
  medium: 2,
  high: 3,
};

const sortOptions: Record<TaskSortOption, string> = {
  default: "Default",
  priority: "Priority",
  title: "A-Z",
  newest: "Newest",
};

const sortFilters: TaskSortOption[] = [
  "default",
  "priority",
  "title",
  "newest",
];

export default function HomeScreen() {
  const [form, setForm] = useState<TaskForm>(initialForm);
  const [search, setSearch] = useState<string>("");
  const router = useRouter();
  const { tasks, addTask, deleteTask, toggleTask } = useTasks();
  const keyword = search.trim().toLowerCase();
  const [statusFilter, setStatusFilter] = useState<TaskStatusFilter>("all");
  const [priorityFilter, setPriorityFilter] =
    useState<TaskPriorityFilter>("all");

  const [sortBy, setSortBy] = useState<TaskSortOption>("default");

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(keyword) ||
      task.description.toLowerCase().includes(keyword);

    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "completed" && task.isCompleted) ||
      (statusFilter === "pending" && !task.isCompleted);

    const matchesPriority =
      priorityFilter === "all" || task.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  const sortedTasks = [...filteredTasks].sort((a, b) => {
    switch (sortBy) {
      case "priority":
        return priorityRank[b.priority] - priorityRank[a.priority];

      case "title":
        return a.title.localeCompare(b.title);

      case "newest":
        return b.id - a.id;

      default:
        return 0;
    }
  });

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
    console.log("Navigation to task : ", id);
    router.push({
      pathname: "/task/[id]",
      params: {
        id: id.toString(),
      },
    });
  };

  const handleResetFilters = (): void => {
    setSearch("");
    setStatusFilter("all");
    setPriorityFilter("all");
    setSortBy("default");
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

      <TextInput
        style={styles.searchInput}
        placeholder="Search Tasks..."
        value={search}
        onChangeText={setSearch}
        autoCorrect={false}
        autoCapitalize="none"
      />

      <View style={styles.resultContainer}>
        <Text style={styles.resultCount}>
          Showing {filteredTasks.length} of {tasks.length} tasks
        </Text>

        <Pressable onPress={handleResetFilters}>
          <Text style={styles.resetText}>Reset</Text>
        </Pressable>
      </View>

      <Text style={styles.filterLabel}>Status</Text>
      <View style={styles.filterContainer}>
        {statusFilters.map((status) => (
          <Pressable
            key={status}
            onPress={() => setStatusFilter(status)}
            style={[
              styles.filterButton,
              statusFilter === status && styles.selectedFilter,
            ]}
          >
            <Text style={styles.filterText}>{status}</Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.filterLabel}>Priority</Text>

      <View style={styles.filterContainer}>
        {priorityFilters.map((priority) => (
          <Pressable
            key={priority}
            onPress={() => setPriorityFilter(priority)}
            style={[
              styles.filterButton,
              priorityFilter === priority && styles.selectedFilter,
            ]}
          >
            <Text style={styles.filterText}>{priority}</Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.filterLabel}>Sort by</Text>

      <View style={styles.filterContainer}>
        {sortFilters.map((option) => (
          <Pressable
            key={option}
            onPress={() => setSortBy(option)}
            style={[
              styles.filterButton,
              sortBy === option && styles.selectedFilter,
            ]}
          >
            <Text style={styles.filterText}>{sortOptions[option]}</Text>
          </Pressable>
        ))}
      </View>

      <FlatList<Task>
        data={sortedTasks}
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
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            {tasks.length === 0 ? "No tasks available" : "No matching tasks"}
          </Text>
        }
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
  searchInput: {
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    backgroundColor: "#F8FAFC",
    marginBottom: 12,
  },
  resultCount: {
    fontSize: 13,
    color: "#64748B",
    marginBottom: 12,
  },
  emptyText: {
    textAlign: "center",
    color: "#64748B",
    marginTop: 24,
  },

  filterLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: "#64748B",
    marginBottom: 8,
  },
  filterContainer: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 12,
  },
  filterButton: {
    flex: 1,
    paddingVertical: 10,
    backgroundColor: "#F1F5F9",
    borderRadius: 8,
    alignItems: "center",
  },
  selectedFilter: {
    backgroundColor: "#C7D2FE",
  },
  filterText: {
    fontSize: 12,
    textTransform: "capitalize",
  },
  resultContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  resetText: {
    color: "#4366F1",
    fontSize: 13,
    fontWeight: "600",
  },
});
