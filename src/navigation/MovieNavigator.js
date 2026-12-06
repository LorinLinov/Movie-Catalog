import { createNativeStackNavigator } from '@react-navigation/native-stack';
import CatalogScreen from '../screens/CatalogScreen';
import DetailsScreen from '../screens/DetailsScreen';
import AddScreen from '../screens/AddScreen';
import EditScreen from '../screens/EditScreen';
// import HomeScreen from '../screens/HomeScreen';

const Stack = createNativeStackNavigator();
export default function MovieNavigator() {
    return (
        <Stack.Navigator>
            {/* <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Movie Catalog' }} /> */}
            <Stack.Screen name="Catalog" component={CatalogScreen} options={{ title: 'Catalog' }} />
            <Stack.Screen name="Details" component={DetailsScreen} options={{ title: 'Details' }} />
            <Stack.Screen name="Add" component={AddScreen} options={{ title: 'Add Movie' }} />
            <Stack.Screen name="Edit" component={EditScreen} options={{ title: 'Edit Movie' }} />
        </Stack.Navigator>
    );
}