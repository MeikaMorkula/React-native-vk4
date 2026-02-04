import React from "react";
import { Pressable, Text } from "react-native";
import type { Task } from "../asyncStorage/Task";

type props = {
  task: Task;
  onDone: (id: number) => void;
};

export default function TodoRow({ task, onDone }: props) {
  return (
    <Pressable onPress={() => onDone(task.id)}>
      <Text
        style={{
          textDecorationLine: task.done ? "line-through" : "none",
        }}
      >
        {task.content}
      </Text>
    </Pressable>
  );
}
