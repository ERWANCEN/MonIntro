import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Home from "../screen/Home";
import Detail from "../screen/Detail";

const Stack = createNativeStackNavigator();

export default function ArticleStack() {
    return(
        <Stack.Navigator>
            <Stack.Screen name="Home" component={Home} />
            <Stack.Screen name="Detail" component={Detail} />
            <Stack.Screen name="Update" component={""} />
        </Stack.Navigator>
    )
}