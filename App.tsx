
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { getTasks, saveTaskToStorage } from "./asyncStorage/Task";
import type { Task } from "./asyncStorage/Task";
import TodoTaskList from "./components/todoTaskList";
import TodoTextField from "./components/todoTextField";

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [text, setText] = useState("");

  useEffect(() => {
    getTasks().then(setTasks);
  }, []);

  const addTask = async () => {
    if (!text.trim()) return;

    const newTask: Task = {
      id: Date.now(),
      content: text,
      done: false,
    };

    setTasks((prev) => [...prev, newTask]);
    setText("");

    await saveTaskToStorage(newTask);
  };

  const toggleDone = (id: number) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Todo App</Text>

      <TodoTextField text={text} onTextChange={setText} onAdd={addTask} />

      <TodoTaskList tasks={tasks} onClick={toggleDone} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 16,
    backgroundColor: "#fff",
  },

  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 16,
    textAlign: "center",
  },
});
