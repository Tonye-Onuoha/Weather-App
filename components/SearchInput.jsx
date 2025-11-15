import { StyleSheet, TextInput, View, Platform } from "react-native";
import PropTypes from "prop-types";
import { useState } from "react";

function SearchInput(props, defaultPlaceholderText = "") {
    const [text, setText] = useState("");

    function handleSubmit() {
        if (!text) {
            return;
        }
        props.onSubmit(text);
        setText("");
    }

    return (
        <View style={styles.container}>
            <TextInput
                value={text}
                autoCorrect={false}
                placeholder={props.placeholder || defaultPlaceholderText}
                placeholderTextColor="white"
                style={styles.textInput}
                clearButtonMode={Platform.OS === "ios" ? "always" : undefined}
                onChangeText={setText}
                onSubmitEditing={handleSubmit} // Triggered once you hit the "Enter" key.
            />
        </View>
    );
}

SearchInput.propTypes = {
    onSubmit: PropTypes.func.isRequired,
    placeholder: PropTypes.string
};

const styles = StyleSheet.create({
    container: {
        height: 40,
        width: 300,
        paddingHorizontal: 10,
        paddingVertivcal: 10,
        marginTop: 20,
        marginHorizontal: 20,
        borderRadius: 5,
        alignSelf: "center",
        backgroundColor: "#666"
    },

    textInput: {
        flex: 1,
        color: "white"
    }
});

export default SearchInput;
