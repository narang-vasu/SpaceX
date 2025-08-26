import React, { useEffect } from 'react'
import { Platform, Text, View } from 'react-native';
import { PERMISSIONS, request, RESULTS, Permission } from "react-native-permissions";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { SplashStyle } from './SplashStyle';
import Geolocation from "@react-native-community/geolocation";
import { useNavigation } from "@react-navigation/native";
import type { SplashScreenNavigationProp } from '../../APIs/types'

export default function SplashScreen() {
    const navigation = useNavigation<SplashScreenNavigationProp>();

    useEffect(() => {
        requestLocationPermission()
    }, [])

    const requestLocationPermission = async () => {
        try {
            const permission: Permission = Platform.OS === "ios"
                ? PERMISSIONS.IOS.LOCATION_WHEN_IN_USE : PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;

            const result = await request(permission);

            switch (result) { 
                case RESULTS.GRANTED:
                    console.log("Location permission granted");
                    getCurrentPosition();
                    return true;
                case RESULTS.DENIED:
                    console.log("Location permission denied but requestable");
                    return false;
                case RESULTS.BLOCKED:
                    console.log("Permission blocked. Need to open settings.");
                    return false;
                default:
                    return false;
            }
        } catch (err) {
            console.warn(err);
            return false;
        }
    }

    const getCurrentPosition = () => {
        console.log("abc called");
        Geolocation.getCurrentPosition(
            async (pos) => {
                console.log(pos, "pospos")
                const { latitude, longitude } = pos.coords;
                console.log(latitude, longitude, "latlong")
                await AsyncStorage.setItem(
                    "location",
                    JSON.stringify({ lat: latitude, lon: longitude })
                );
                navigation.navigate('List')
            },
            (error) => {
                console.warn("Location error:", error.message);
            },
            {
                enableHighAccuracy: true,
                timeout: 90000000,
            }
        );
    }

    return (
        <View style={SplashStyle.container} >
            <Text style={SplashStyle.text} >Welcome to SpaceX</Text>
        </View>
    )
}