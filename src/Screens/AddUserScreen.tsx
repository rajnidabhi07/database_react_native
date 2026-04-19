import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { getDB } from '../database/database';
import { insertUser } from '../database/queries';

export default function AddUserScreen({ navigation }: any) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');

  const handleAdd = async () => {
    if (!name || !email || !age) {
      Alert.alert('Please fill all fields');
      return;
    }

    try {
      const db = await getDB();
      await insertUser(db, name, email, Number(age));

      Alert.alert('User added');

      setName('');
      setEmail('');
      setAge('');
    } catch (e) {
      Alert.alert('Error adding user');
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Name"
        style={styles.input}
        value={name}
        onChangeText={setName}
      />

      <TextInput
        placeholder="Email"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        placeholder="Age"
        style={styles.input}
        value={age}
        keyboardType="numeric"
        onChangeText={setAge}
      />

      <Button title="Add User" onPress={handleAdd} />

      <View style={{ marginTop: 20 }}>
        <Button
          title="View Users"
          onPress={() => navigation.navigate('UserList')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  input: {
    borderWidth: 1,
    marginBottom: 10,
    padding: 10,
    borderRadius: 5,
  },
});