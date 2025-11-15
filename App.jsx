import { StatusBar } from "expo-status-bar";
import {
    StyleSheet,
    Text,
    View,
    KeyboardAvoidingView,
    ImageBackground,
    Platform,
    ActivityIndicator
} from "react-native";
import SearchInput from "./components/SearchInput";
import { getCoordinates, getWeather } from "./utils/helpers";
import { useState, useEffect } from "react";

export default function App() {
    const [location, setLocation] = useState("");
    const [lat, setLat] = useState(null);
    const [lon, setLon] = useState(null);
    const [weather, setWeather] = useState("");
    const [temperature, setTemperature] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(false);

    const handleLocation = (city) => {
        let newCity = city.slice(1);
        newCity = city[0].toUpperCase() + newCity;
        setLocation(newCity);
    };

    useEffect(() => {
        if (!location) {
            return;
        }
        let ignore = false;
        setLoading(true);
        async function getCoordsData() {
            try {
                const data = await getCoordinates(location);
                const result = data[0];
                const latitude = result.lat;
                const longitude = result.lon;
                if (!ignore) {
                    setLat(latitude);
                    setLon(longitude);
                }
                setLoading(false);
            } catch (error) {
                setError(error.message);
                setLoading(false);
            }
        }
        getCoordsData();
        return () => (ignore = true);
    }, [location]);

    useEffect(() => {
        async function getWeatherData() {
            try {
                const data = await getWeather(lat, lon);
                const weather = data.weather[0];
                const temperature = data.main.temp;
                setWeather(weather.main);
                setTemperature(temperature);
            } catch (error) {
                setError(error.message);
            }
        }
        if (lat && lon) {
            getWeatherData();
        }
    }, [lat, lon]);

    return (
        <KeyboardAvoidingView style={styles.container} behavior="padding">
            <StatusBar style="light" />
            <ImageBackground
                source={require("./assets/pexels-hellochemo-2569471.jpg")}
                style={styles.imageContainer}
                imageStyle={styles.image}>
                <View style={styles.detailsContainer}>
                    <ActivityIndicator animating={loading} color="white" size="large" />

                    {!loading && (
                        <View>
                            {error && (
                                <Text style={[styles.smallText, styles.textStyle]}>
                                    Could not load weather, please try a different city.
                                </Text>
                            )}
                            {!error && (
                                <View>
                                    <Text style={[styles.largeText, styles.textStyle]}>{location}</Text>
                                    <Text style={[styles.smallText, styles.textStyle]}>{weather}</Text>
                                    <Text style={[styles.largeText, styles.textStyle]}>
                                        {temperature && `${Math.round(temperature)}°`}
                                    </Text>
                                </View>
                            )}

                            <SearchInput placeholder={"Search any city"} onSubmit={handleLocation} />
                        </View>
                    )}
                </View>
            </ImageBackground>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff"
    },
    imageContainer: {
        flex: 1
    },
    image: {
        flex: 1,
        width: null,
        height: null,
        resizeMode: "cover"
    },
    detailsContainer: {
        flex: 1,
        justifyContent: "center",
        backgroundColor: "rgba(0,0,0,0.2)",
        paddingHorizontal: 20
    },
    textStyle: {
        textAlign: "center",
        fontFamily: Platform.OS === "ios" ? "AvenirNext-Regular" : "Roboto",
        color: "white"
    },
    largeText: {
        fontSize: 44
    },
    smallText: {
        fontSize: 18
    }
});

// KeyboardAvoidingView can accept a prop to customize how the keyboard adjusts e.g behavior="padding"
// It can change its height, position or bottom padding in relation to the position of the virtual keyboard.
