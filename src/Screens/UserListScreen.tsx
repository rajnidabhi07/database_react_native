import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Button,
  FlatList,
  StyleSheet,
  Alert,
  TouchableOpacity,
} from 'react-native';

import { getDB } from '../database/database';
import {
  getUsers,
  deleteUser,
  updateUser,
  getUserById,
} from '../database/queries';

export default function UserListScreen() {
  const [users, setUsers] = useState<any[]>([]);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    const db = await getDB();
    const data = await getUsers(db);
    setUsers(data);
  };

  const handleDelete = async (id: number) => {
    const db = await getDB();
    await deleteUser(db, id);
    loadUsers();
  };

  const handleEdit = async (item: any) => {
    const db = await getDB();

    // Simple demo edit (change name)
    await updateUser(db, item.id, item.name + ' Updated', item.email, item.age);

    loadUsers();
  };

  const handleItemPress = async (id: number) => {
    try {
      const db = await getDB();
      const user = await getUserById(db, id);

      if (!user) {
        Alert.alert('User not found');
        return;
      }

      Alert.alert(
        'User Details',
        `👤 Name: ${user.name}\n📧 Email: ${user.email}\n🎂 Age: ${user.age}`,
      );
    } catch (error) {
      Alert.alert('Error fetching user');
    }
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={users}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => handleItemPress(item.id)}
            style={styles.card}
          >
            <Text>{item.name}</Text>
            <Text>{item.email}</Text>
            <Text>{item.age}</Text>

            <View style={styles.row}>
              <Button title="Edit" onPress={() => handleEdit(item)} />
              <Button title="Delete" onPress={() => handleDelete(item.id)} />
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  card: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 10,
    borderRadius: 6,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
});
