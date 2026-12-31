import { TaskProvider } from "@/context/TaskContext";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <TaskProvider>
      <Stack>
        <Stack.Screen
          name="(tabs)"
          options={{
            headerShown: false,
          }}
        />

        <Stack.Screen
          name="task/[id]"
          options={{
            title: "Task Details",
            headerBackTitle: "Home",
            headerTransparent: false,
            headerLargeTitle: false,
          }}
        />

        <Stack.Screen
          name="task/create"
          options={{
            title: "New Task",
            headerBackTitle: "Home",
            headerTransparent: false,
          }}
        />
      </Stack>
    </TaskProvider>
  );
}
