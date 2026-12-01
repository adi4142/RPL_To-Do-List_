
import React, { useEffect, useState } from 'react';

import {
  StatusBar,
  View,
  Alert,
  StyleSheet,
  ActivityIndicator,
  Text,
} from 'react-native';

import type { Task } from './src/types/task';

import {
  getTasks,
  createTask,
  updateTask,
  deleteTask as removeTask,
} from './src/services/api';

import AppHeader from './src/components/AppHeader';
import TaskSummary from './src/components/TaskSummary';
import TaskList from './src/components/TaskList';
import TaskFormModal from './src/components/TaskFormModal';
import AddTaskButton from './src/components/AddTaskButton';

const App = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  // Mengambil data dari Laravel
  const loadTasks = async () => {
    try {
      setLoading(true);

      const data = await getTasks();

      setTasks(
        data.map((task) => ({
          ...task,
          id: String(task.id),
        })),
      );
    } catch (error) {
      Alert.alert(
        'Koneksi Gagal',
        error instanceof Error
          ? error.message
          : 'Tidak dapat mengambil data tugas.',
      );
    } finally {
      setLoading(false);
    }
  };

  // Mengambil data ketika aplikasi dibuka
  useEffect(() => {
    loadTasks();
  }, []);

  const completed = tasks.filter(
    (task) => task.completed,
  ).length;

  const pending = tasks.length - completed;

  const openAddModal = () => {
    setEditingTask(null);
    setModalVisible(true);
  };

  const openEditModal = (task: Task) => {
    setEditingTask(task);
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    setEditingTask(null);
  };

  // Tambah dan edit tugas melalui API
  const handleSubmit = async (
    title: string,
    description: string,
    category: string,
  ) => {
    try {
      if (editingTask) {
        const updatedTask = await updateTask(editingTask.id, {
          title,
          description,
          category,
        });

        setTasks((previous) =>
          previous.map((task) =>
            task.id === editingTask.id
              ? { ...updatedTask, id: String(updatedTask.id) }
              : task,
          ),
        );
      } else {
        const newTask = await createTask({
          title,
          description,
          category,
          completed: false,
        });

        setTasks((previous) => [
          { ...newTask, id: String(newTask.id) },
          ...previous,
        ]);
      }

      closeModal();
    } catch (error) {
      Alert.alert(
        'Gagal Menyimpan',
        error instanceof Error
          ? error.message
          : 'Terjadi kesalahan saat menyimpan tugas.',
      );
    }
  };

  // Mengubah status tugas
  const toggleTask = async (id: string) => {
    const task = tasks.find((item) => item.id === id);

    if (!task) return;

    try {
      const updatedTask = await updateTask(id, {
        completed: !task.completed,
      });

      setTasks((previous) =>
        previous.map((item) =>
          item.id === id
            ? { ...updatedTask, id: String(updatedTask.id) }
            : item,
        ),
      );
    } catch (error) {
      Alert.alert(
        'Gagal Memperbarui',
        error instanceof Error ? error.message : 'Terjadi kesalahan.',
      );
    }
  };

  // Menghapus tugas
  const deleteTask = (id: string) => {
    Alert.alert(
      'Delete Task',
      'Are you sure you want to delete this task?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await removeTask(id);

              setTasks((previous) =>
                previous.filter((task) => task.id !== id),
              );
            } catch (error) {
              Alert.alert(
                'Gagal Menghapus',
                error instanceof Error
                  ? error.message
                  : 'Terjadi kesalahan.',
              );
            }
          },
        },
      ],
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="dark-content"
      />

      <View style={styles.content}>
        <AppHeader />

        <TaskSummary
          total={tasks.length}
          completed={completed}
          pending={pending}
        />

        {loading ? (
          <View style={styles.loading}>
            <ActivityIndicator size="large" color="#9275C4" />
            <Text style={styles.loadingText}>
              Loading tasks...
            </Text>
          </View>
        ) : (
          <TaskList
            tasks={tasks}
            onToggle={toggleTask}
            onEdit={openEditModal}
            onDelete={deleteTask}
          />
        )}
      </View>

      <AddTaskButton onPress={openAddModal} />

      <TaskFormModal
        visible={modalVisible}
        editingTask={editingTask}
        onClose={closeModal}
        onSubmit={handleSubmit}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F6FC',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: '#9275C4',
    marginTop: 12,
  },
});

export default App;
