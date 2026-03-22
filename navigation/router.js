import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

// STACKS
import ArticleStack from "./ArticleStack";

// SCREEN
import Post from "../screen/Post";


const Tabs = createBottomTabNavigator();

export default function AppNavigation(){

    return(
        <NavigationContainer>
            <Tabs.Navigator>
                <Tabs.Screen 
                    name="Home"
                    component={ArticleStack}
                    options={{ headerShown: false }}
                />
                <Tabs.Screen 
                    name="Post"
                    component={Post}                
                />
            </Tabs.Navigator>
        </NavigationContainer>
    )

};