import React, {Component} from "react";
import users from "../api/users";
import {StyleSheet, Text, View} from "react-native";

class Email2Name extends Component {
    constructor(props) {
        super(props);
        this.state = {
            pressed: false,
            email: this.props.email,
            preText: this.props.preText || '',
            postText: this.props.post || '',
            name: "",
        };
    }

    email2Name = (email) => {
        let Name = "ABC";
        users.email2Name(email)
            .then((result) => {
                console.log(result.data);
                this.setState({
                    name: result.data?.type,
                });
            })
            .catch((error) => console.log("error", error));
    };

    componentDidMount() {
        this.email2Name(this.state.email);
    }

    render() {
        return <View style={[styles.e2n]} key={`e2m`}>
            <Text
                style={[this.props.style]}
                onPress={() => {
                    this.setState({
                        pressed: !this.state.pressed,
                    });
                }}>
                {this.state.preText + " " +
                (this.state.pressed ?
                    this.state.email :
                    this.state.name) +
                this.state.postText + " "
                }
            </Text>
            {this.props.children}

        </View>;

    }
}

const styles = StyleSheet.create({
    e2n: {
        display: "flex",
        flexDirection: "column"
    },
    child: {
        display: "flex",
        alignItems: "flex-start",
        flexDirection: "column"
    },
});

export default Email2Name;
