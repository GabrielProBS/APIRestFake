import React, { useEffect, useState } from "react";
import { View, Text, FlatList, Button, TextInput } from "react-native";

import styles from "../styles/styles";
import { getPeople, deletePerson } from "../servers/peopleCrud";

export default function HomeScreen({ navigation }) {

    const [people, setPeople] = useState([]);
    const [search, setSearch] = useState("");

    async function loadPeople() {
        const data = await getPeople();
        setPeople(data);
    }

    useEffect(() => {
        loadPeople();
    }, []);

    const filteredPeople = people.filter((p) => {
        const term = search.toLowerCase();
        return (
            p.firstName.toLowerCase().includes(term) ||
            p.lastName.toLowerCase().includes(term) ||
            p.email.toLowerCase().includes(term) ||
            p.phone.toLowerCase().includes(term)
        );
    });

    return (
        <View style={styles.container}>

            <Text style={styles.title}>Pessoas</Text>

            <TextInput
                placeholder="Buscar pessoa..."
                value={search}
                onChangeText={setSearch}
                style={styles.searchInput}
            />

            <Button
                title="Adicionar Pessoa"
                onPress={() => navigation.navigate("AddEdit")}
            />

            <FlatList
                data={filteredPeople}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <CardPerson
                        item={item}
                        navigation={navigation}
                        refresh={loadPeople}
                    />
                )}
            />

        </View>
    );
}

function CardPerson({ item, navigation, refresh }) {
    return (
        <View style={styles.card}>

            <View>
                <Text style={styles.name}>
                    {item.firstName} {item.lastName}
                </Text>
                <Text style={styles.email}>
                    {item.email}
                </Text>
                <Text style={styles.phone}>
                    {item.phone}
                </Text>
            </View>

            <View>
                <Button
                    title="Editar"
                    onPress={() => navigation.navigate("AddEdit", { person: item })}
                />
                <Button
                    title="Deletar"
                    onPress={async () => {
                        await deletePerson(item.id);
                        refresh();
                    }}
                />
            </View>

        </View>
    );
}