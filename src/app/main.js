import React from 'react';
import {View, Text,TextInput,Button,StyleSheet,Image,ScrollView} from 'react-native';
import { useState, useEffect } from 'react';

// fetch("https://fakestoreapi.com/products")

// const data = await response.json();

function App() {
    const [items, setItems] = useState([]);
    const [searchText, setSearchText] = useState('');

useEffect(() => {
        async function allProdicts() {
            const Api = await fetch('https://fakestoreapi.com/products');
            const allitems = await Api.json();
            setItems(allitems);
        }

        allProdicts();
    }, []);

    const orderProduct = items.filter((itemt) =>
        itemt.title.toLowerCase().includes(searchText.toLowerCase())
    );

    return (
        <ScrollView contentContainerStyle={styles.viewing}>
            <Text style={styles.heading}>Product Catalog</Text>

            <TextInput
                placeholder='Search products...'
                value={searchText}
                onChangeText={setSearchText}
                style={styles.searchInput}
            />

            {orderProduct.length === 0 ? (
                <Text style={styles.notfound}>No products found</Text>
            ) : (
                orderProduct.map((item) => (
                    <View key={item.id} style={styles.carditem}>
                        <Text style={styles.texting}>{item.title}</Text>
                        <Text style={styles.price}>${item.price}</Text>
                        <Image
                            style={styles.productImage}
                            source={{ uri: item.image }}
                            resizeMode='contain'
                        />
                    </View>
                ))
            )}
        </ScrollView>
    );
}
    // const [searchText, setSearchText] = useState('');
    // const [products, setProducts] = useState([]);
    

    // return(

    //     <View style ={styles.viewing}>


    //         <TextInput placeholder = 'Search Products' style = {{height: 40, borderColor: 'gray', borderWidth: 1}}/>

    //         <Text>Available Products</Text>


            



    //     </View>
    // )
const styles = StyleSheet.create({
viewing: {
padding: 18,
paddingBottom: 57,
        
justifyContent: 'center',
alignItems: 'center',
backgroundColor: 'red',
    },
heading: {
fontSize: 24,
fontWeight: 'bold',
textAlign: 'center',

},

carditem: {
width: '100%',
marginBottom: 16,
alignItems: 'center',
    },
texting: {
fontSize: 18,
fontWeight: 'bold',
textAlign: 'center',
with: '97%',
height: 45,

    },
price: {
fontSize: 34,
fontWeight: 'bold',


},
productImage: {
width: 150,
height: 150,},
notfound: {
fontSize: 30,
color: 'blue',
fontWeight: 'bold',
    },
}); 

export default App;