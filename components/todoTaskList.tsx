import { SwipeListView } from "react-native-swipe-list-view";
import TodoRow from "./todoRow";
import type { Task } from "../asyncStorage/Task";
import { View, StyleSheet } from "react-native";

type props = {
  tasks: Task[];
  onClick: (id: number) => void;
};

export default function TodoTaskList({ tasks, onClick }: props) {
  return (
    <SwipeListView
      data={tasks}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <TodoRow task={item} onDone={onClick}></TodoRow>
      )}
      renderHiddenItem={() => <View style={styles.rowBack} />}
      rightOpenValue={-75}
      disableRightSwipe
    ></SwipeListView>
  );
}

const styles = StyleSheet.create({

  rowFront: {
    backgroundColor: "#f9f9f9",
    borderBottomWidth: 1,
    borderColor: "#eee",
    padding: 16,
  },
  rowBack: {
    backgroundColor: "#ddd",
    flex: 1,
    alignItems: "flex-end",
    justifyContent: "center",
    paddingRight: 20,
  },
});
