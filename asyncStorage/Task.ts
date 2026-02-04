import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY: string = "VARASTON_AVAIN";

export interface Task {
  id: number;
  done: boolean;
  content: string;
}

export const saveTaskToStorage = async (task: Task): Promise<void> => {
  try {
    const json = await AsyncStorage.getItem(STORAGE_KEY);
    const tasks: Task[] = json ? JSON.parse(json): [];

    tasks.push(task);

    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.log(error);
  }
};

export const getTasks = async() =>
{
    try {
        const json = await AsyncStorage.getItem(STORAGE_KEY);
        if(json)
        {
            return JSON.parse(json) as Task[];
        }
        else return [];
        
    } catch (error) {
        console.log("ei toimi"+ error)
        return [];
    }
}
