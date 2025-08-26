import React, { useCallback, useEffect, useState } from "react";
import { FlatList, Image, RefreshControl, Text, TextInput, TouchableOpacity, View, BackHandler, Alert } from "react-native";
import { fetchLaunches } from "../../APIs/APIs";
import { ListStyle } from "./ListStyle";
import { Launch } from "../../APIs/types";
import { format } from 'date-fns';
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import type { DetailScreenNavigationProp } from '../../APIs/types'
import RNExitApp from 'react-native-exit-app';

export default function ListScreen() {
    const navigation = useNavigation<DetailScreenNavigationProp>();
    const [page, setPage] = useState(1);
    const [items, setItems] = useState<Launch[]>([]);
    const [loading, setLoading] = useState(false);
    const [refreshing, setRefreshing] = useState(false);
    const [search, setSearch] = useState('');

    useFocusEffect(
        useCallback(() => {
            const backAction = (): boolean => {
                Alert.alert(
                    'Exit App',
                    'Are you sure you want to exit SpaceX?',
                    [
                        {text: 'OK', onPress: () => RNExitApp.exitApp()},
                        {text: 'Cancel', onPress: () => null}
                    ]
                )
                return true;
            };

            const backHandler = BackHandler.addEventListener(
                "hardwareBackPress",
                backAction
            );

            return () => backHandler.remove();
        }, [])
    );

    const load = useCallback(async (pageToLoad = 1, isRefresh = false) => {
        try {
            if (isRefresh) {
                setRefreshing(true);
            } else {
                setLoading(true);
            }
            const { docs } = await fetchLaunches(pageToLoad, 10, search || undefined);
            console.log(docs, "docsdocsdocs");
            setItems(prev => (pageToLoad === 1 ? docs : [...prev, ...docs]));
            setPage(pageToLoad);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, [search]);

    useEffect(() => { load(1); }, [load, search]);

    const handlePress = (launch: Launch) => {
        navigation.navigate('Detail', { launch: launch })
    }

    const renderLaunchList = ({ item }: { item: Launch }) => {
        return (
            <TouchableOpacity onPress={() => handlePress(item)} style={ListStyle.renderBtn}>
                <Image
                    source={item.links.patch.small ? { uri: item.links.patch.small } : require('../../Images/placeholder.png')}
                    style={ListStyle.img1}
                />
                <View style={ListStyle.section}>
                    <Text style={ListStyle.text1}>{item.name}</Text>
                    <Text style={ListStyle.text2}>{format(new Date(item.date_utc), 'PPpp')}</Text>
                </View>
                <Text style={[ListStyle.text4, { color: item.success ? 'green' : item.success === false ? 'red' : '#666' }]}>
                    {item.success === null ? 'TBD' : item.success ? 'Success' : 'Failed'}
                </Text>
            </TouchableOpacity>
        )
    }

    return (
        <View style={ListStyle.conatiner1}>
            <TextInput
                placeholder="Search mission name"
                placeholderTextColor={"#808080"}
                value={search}
                onChangeText={setSearch}
                style={ListStyle.input}
            />
            <FlatList
                data={items}
                keyExtractor={(i:any) => i.id}
                renderItem={renderLaunchList}
                onEndReached={() => load(page + 1)}
                onEndReachedThreshold={0.5}
                refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => load(1, true)} />}
                ListEmptyComponent={() => 
                    <View style={ListStyle.footerSection}>
                        <Text style={ListStyle.text3} >No launches</Text>
                    </View>
                }
            />
        </View>
    )
}